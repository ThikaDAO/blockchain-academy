# Go Rewrite Plan — Backend Only (React UI kept, Andamio gateway kept)

> **Scope confirmed:** Replace the Next.js server layer with a Go backend. Keep all React UI code and keep using the external Andamio gateway (`preprod.api.andamio.io`) for data, auth, and transaction building. Target: full feature parity.
>
> **Headline finding:** This is a *small* rewrite. There is almost no custom backend today to port — the Node server is ~640 LOC of reverse proxies. The other ~85k LOC is browser code (React, Mesh wallet SDK, Tiptap, TX watcher) that cannot move to Go and does not need to. Budget weeks, not months.

---

## 1. Audit summary

### 1.1 What exists today

| Layer | Size | Can / should it move to Go? |
|---|---|---|
| Next.js server routes (`src/client-server/api/**`) | 7 files, ~638 LOC | **Yes — this is the rewrite.** |
| React UI (`src/app` 28 pages, `src/ui/components` ~290 files) | ~54k LOC | No. Stays as-is (per decision). |
| Data/TX logic in browser (`src/hooks`, `src/client-server/tx/*`, `src/data`) | ~24k LOC | No. Wallet signing (CIP-30), React Query cache, TX watcher/recovery must run in the browser. Go only transports their HTTP/SSE traffic. |
| Generated API types (`src/data/types/generated/gateway.ts` + duplicate `src/types/generated/gateway.ts`) | 192 types, ~2.1k LOC each | No. Frontend keeps them. Go proxy needs no DTOs for passthrough (see §4). |
| tRPC scaffold (`src/client-server/server/**`, `trpc/**`) | ~200 LOC | **Delete, don't port.** Only an unused `example.hello`; zero client callers. `app/layout.tsx` still wraps `TRPCReactProvider` — remove wrapper when frontend hosting changes (Phase 3), harmless in Phase 1–2. |
| Database | **None.** No Prisma/Drizzle/SQLite/Postgres anywhere. All persistence is upstream (Andamio gateway DB + Cardano chain). | Nothing to migrate. Go backend is stateless (except feedback rate-limit map, §3.5). |
| Tests | 19 files, all client-side logic (TX watcher, SSE parser, polling/indexer fallback, status normalisation, recovery). **Zero tests cover the server routes.** | Frontend tests keep running unchanged. Go needs new contract tests (§6). |

Architecture today (all browser calls go same-origin to Next):

```
Browser (React + Mesh wallet)
  ├─ /api/gateway/api/v2/*        → Next route → inject X-API-Key → preprod.api.andamio.io
  ├─ /api/gateway-stream/api/v2/tx/stream/{hash} → Next SSE proxy → gateway SSE
  ├─ /api/koios/*                 → Next route → Koios REST (no auth)
  ├─ /api/feedback                → Next route → gateway dashboard (auth check) + GitHub Issues API
  ├─ /api/health, /api/version    → Next route (static JSON)
  └─ /api/upload                  → fetch() exists in useImageUpload, but NO route exists (404 today — §1.3)
```

Two-layer auth (must preserve): `X-API-Key` (app, injected server-side, billed to app) + `Authorization: Bearer <user JWT>` (forwarded verbatim when present). JWT storage/validation stays client-side (`localStorage` keys `andamio_jwt`, `andamio_dev_jwt`, `andamio_dev_refresh_token`); the Go backend must **not** validate user JWTs (except feedback, which already delegates to the gateway). Wallet-switch auto-logout (2s polling in `andamio-auth-context.tsx`) is browser-only and unaffected.

### 1.2 The exact server surface to port (7 routes)

| # | Route | File (LOC) | Behaviour to replicate |
|---|---|---|---|
| 1 | `GET\|POST /api/gateway/{*path}` | `api/gateway/[...path]/route.ts` (126) | Transparent JSON proxy to `{GATEWAY_URL}/{path}?{query}`. Injects `X-API-Key`; forwards `Authorization` if present; sets `Content-Type/Accept: application/json;charset=utf-8`. POST body forwarded as-is. **Error translation (load-bearing):** non-2xx upstream → respond with upstream status and `{"error":"Gateway API error: {status} {statusText}","details":"<raw upstream body as string>"}`. Network failure → 500 `{"error":"Failed to fetch from Gateway","details":...}`. Success → upstream JSON re-serialised. Only GET/POST. |
| 2 | `GET /api/gateway-stream/{*path}` | `api/gateway-stream/[...path]/route.ts` (113) | SSE proxy, raw stream passthrough (`text/event-stream`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, `X-Accel-Buffering: no`). 15s headers timeout → `504 {"error":"Gateway stream connection timed out","details":...,"fallback":"polling"}`; other connect errors → 502. Missing upstream body → 502. Used only for `GET /api/v2/tx/stream/{hash}`. |
| 3 | `GET\|POST /api/koios/{*path}` | `api/koios/[...path]/route.ts` (128) | Proxy to Koios base chosen by `NEXT_PUBLIC_CARDANO_NETWORK` (mainnet/preprod/preview `api.koios.rest/api/v1` hosts). No auth. GET success adds `Cache-Control: public, s-maxage=10, stale-while-revalidate=30`. Errors → `{error,details}` with upstream status / 500. **Zero client callers found today** — port anyway for parity (cheap), revisit deletion in Phase 3. |
| 4 | `GET\|POST /api/feedback` | `api/feedback/route.ts` (201) | The only non-proxy logic. See §3.5. |
| 5 | `GET /api/health` | `api/health/route.ts` (21) | `200 {"status":"ok","timestamp":<ISO>,"service":"andamio-frontend"}` — Cloud Run probes. Keep payload identical (including `service` name) at cutover. |
| 6 | `GET /api/version` | `api/version/route.ts` (15) | `{"version","commit","build_id"}` from `NEXT_PUBLIC_APP_VERSION` (package.json), git short hash, composite `version+commit` (injected in `next.config.js`). Go reads plain env `APP_VERSION`/`BUILD_COMMIT`/`BUILD_ID` set by CI/Dockerfile instead. |
| 7 | `GET\|POST /api/trpc/*` | `api/trpc/[trpc]/route.ts` (34) + `server/**` | Dead scaffold. **Do not port.** Verify no UI calls it (confirmed: none), then delete Go-side. Frontend `TRPCReactProvider` removal is Phase 3. |

### 1.3 Pre-existing defects & dead code found (decide, don't silently carry over)

1. **`/api/upload` is broken today.** `src/hooks/api/use-image-upload.ts` POSTs `FormData{file}` + Bearer JWT to `/api/upload`; it is used by the Tiptap editor (`ContentEditor`) and `AndamioImageUrlField`. No route, middleware, or rewrite exists → 404. The Go plan (§5, Phase 2) includes an explicit decision: implement proper upload (new storage backend required) or remove/disable the hook. **Do not assume parity = keep it broken without product sign-off.**
2. **tRPC is dead** (§1.2 #7). Deleting Go-side is safe; flag frontend provider cleanup for Phase 3.
3. **Duplicate generated types drift:** `src/types/generated/gateway.ts` (57,462 B) ≠ `src/data/types/generated/gateway.ts` (56,664 B). CI (`api-types-check.yml`) only diff-checks `src/types/...`, but all hooks import from `~/data/types/generated`. Pre-existing inconsistency; Go proxy is unaffected (transparent), but fix generation to a single output dir opportunistically. Note the spec URL in `scripts/generate-types.sh` (`/openapi/swagger.public.json`); the interactive docs route has been unreachable on preprod.
4. **`/api/koios/*` has no callers** — possibly Mesh/Koios used elsewhere or legacy. Port for parity; delete later only with confirmation.
5. **Gateway proxy is wide open:** any `[...path]` is forwarded with the app API key (by design — app-billed). Go parity = same openness. Optional hardening (restrict to `/api/v2/*` prefix) is a behaviour change requiring sign-off (§7).

### 1.4 What the frontend expects from the backend (contracts)

- **54 gateway suffixes** under `GATEWAY_API_BASE = /api/gateway/api/v2` (full inventory in §8), 67 POST + 5 GET call sites (merged list/get endpoints are POST-reads — e.g. `POST /course/student/courses/list`, `POST /user/dashboard`). Go must forward method, raw body, and query string byte-for-byte; never re-serialise bodies (empty-object `{}` dashboard posts, ordering, number formats).
- **18 transaction build endpoints** (`/api/v2/tx/*`, §8.2) returning unsigned CBOR (`unsigned_tx` / `unsignedTxCBOR`), with client-side Zod validation, Mesh `signTxReturnFullTx(cbor, partial=true)`, `submitTx`, then `POST /api/v2/tx/register` (client retries 3×, backoff 2s/4s/8s, retryable 500/502/503/504 — Go must not retry or alter statuses). `confirmed` is **not** terminal; UI waits for `updated`.
- **SSE + fallbacks (browser-resident):** `useTxStream`/`txWatcherStore` (738 LOC) → SSE via gateway-stream proxy, polling fallback `GET /tx/status/{txHash}`, indexer fallback via commitment GETs, pending-registration recovery from `localStorage`. Go's only job: unbuffered, cancellation-aware streaming (§3.3). Any buffering/timeout misconfiguration silently breaks TX confirmation UX — highest-risk item in this rewrite.
- **Error shapes parsed by client:** `gateway.ts:parseGatewayError` handles `{error:{message,details}}` envelope **and** legacy flat `{details}` produced by current proxies; `use-transaction.ts` has its own copy of that logic; `andamio-auth.ts:extractGatewayErrorMessage` a third. §3.2 replicates the proxy error translation exactly (including the stringified-JSON `details`).
- **Direct gateway fetches:** `GET /api/gateway/api/v2/user/exists/{alias}` (alias availability, 200 `{exists:boolean}` — check body, not status), auth flows in `andamio-auth.ts` (user: `POST /api/v2/auth/login/session` → CIP-30 sign nonce → `POST /api/v2/auth/login/validate`; developer email: register/login session+complete, refresh, API-key/profile/usage endpoints — §8.3). All through the same proxy; Go needs no auth-specific code.
- **Runtime config the UI needs:** `NEXT_PUBLIC_ACCESS_TOKEN_POLICY_ID` (56 hex), `NEXT_PUBLIC_CARDANO_NETWORK`, optional `NEXT_PUBLIC_BLOCKFROST_PROJECT_ID`, `NEXT_PUBLIC_WEB3_SDK_PROJECT_ID`/`NETWORK`. Phase 1 keeps Next build-time env (no change). Phase 3 (if frontend becomes static) Go serves `GET /api/config` JSON and frontend reads once at boot.

### 1.5 Environment variables (complete)

| Var | Today | Go owner |
|---|---|---|
| `ANDAMIO_API_KEY` | Server secret (required) | Go env (secret manager) |
| `NEXT_PUBLIC_ANDAMIO_GATEWAY_URL` | Client-exposed but only used server-side in routes (+ network label) | Go: `ANDAMIO_GATEWAY_URL` |
| `NEXT_PUBLIC_CARDANO_NETWORK` (`mainnet\|preprod\|preview`) | Client + Koios base selection | Go config + frontend runtime config (Phase 3) |
| `NEXT_PUBLIC_ACCESS_TOKEN_POLICY_ID` | Client (token detection) | Frontend runtime config |
| `GITHUB_TOKEN`, `GITHUB_REPO` | Server optional (feedback) | Go env |
| `NEXT_PUBLIC_BLOCKFROST_PROJECT_ID`, `NEXT_PUBLIC_WEB3_SDK_PROJECT_ID`, `NEXT_PUBLIC_WEB3_SDK_NETWORK`, `NEXT_PUBLIC_DEBUG_LOGGING` | Client optional | Frontend runtime config |
| `NEXT_PUBLIC_APP_VERSION` / `BUILD_COMMIT` / `BUILD_ID` | Injected by `next.config.js` | Go: `APP_VERSION`/`BUILD_COMMIT` from CI |

Validation today via `@t3-oss/env-nextjs` + Zod (`src/env.js`): required = API key, gateway URL, network, policy ID. Go equivalent: fail-fast startup validation (§3.6).

---

## 2. Target architecture

```
                        ┌── Go binary (single container / Cloud Run service)
Browser (React,         │   GET|POST /api/gateway/*        → httputil.ReverseProxy → Andamio gateway (X-API-Key injected)
 unchanged code) ───────┤   GET     /api/gateway-stream/*  → streaming ReverseProxy (FlushInterval=-1) → gateway SSE
                        │   GET|POST /api/koios/*          → ReverseProxy → Koios (network-selected base)
                        │   GET|POST /api/feedback         → handler: gateway auth-check + GitHub Issues
                        │   GET     /api/health, /api/version
                        │   (Phase 3) GET /api/config + embedded static frontend
                        └──▶ Andamio gateway · Koios · api.github.com
```

- **Phase 1–2 (committed scope):** Go backend + existing Next.js frontend as two processes/services. During dev, Next runs UI-only and points API calls at Go (env/configurable base or dev proxy). Production: load balancer / Cloud Run routing sends `/api/*` to Go, everything else to Next — or simpler first cut: Next frontend server proxies `/api/*` → Go service (one extra hop, zero frontend change, still removes Node server *logic*). Choose direct routing at cutover if possible; proxy-hop is acceptable interim.
- **Phase 3 (optional, decide after parity):** `next export`/Vite static build embedded in the Go binary (`embed.FS`), Go serves SPA + API from one artifact, Node runtime eliminated entirely. This touches routing/layouts (`src/app/**`, `TRPCReactProvider`, `next/font`, `next/image` remote allowlist in `next.config.js`) — deliberately **out** of the backend-only scope until parity is proven.
- **No templ/HTMX rewrite** (your choice: keep React UI). Wallet signing, Tiptap, and React Query remain browser JS regardless of backend language — a Go-template UI would still need JS islands for CIP-30/Mesh, which is why backend-only is the right call for parity.

**Recommended Go stack:** Go ≥1.22, **stdlib only** (`net/http` ServeMux with `{path...}` wildcards, `httputil.ReverseProxy`, `log/slog`). No web framework — for a reverse proxy + one handler, frameworks add nothing. JSON via `encoding/json` raw passthrough (`json.RawMessage` / `io.Copy`); never decode/re-encode proxied bodies. Config via env with fail-fast validation (small hand-rolled loader; `caarlos0/env` optional). No DB, no sessions, no migrations.

---

## 3. Go backend specification

Suggested layout (single module, ~6 files of substance):

```
cmd/server/main.go          # wiring, server timeouts, graceful shutdown
internal/config/config.go   # env loading + validation
internal/proxy/proxy.go     # gateway + koios reverse proxies, error translation (§3.1–3.2)
internal/feedback/feedback.go # §3.5 (rate limiter, UA parse, GitHub client)
internal/server/server.go   # mux routes, /api/health, /api/version,request-id/logging middleware
```

### 3.1 Gateway proxy (`/api/gateway/*`, `GET|POST`)
- Upstream URL: `{ANDAMIO_GATEWAY_URL}/{rest-of-path}` + raw query preserved verbatim. Join paths with single slashes; do not clean/redirect (no `ServeMux` path cleaning surprises — use `rest := r.PathValue("path")` under pattern `/api/gateway/{path...}` and build URL manually).
- Headers upstream: `X-API-Key: <key>` always; `Authorization` forwarded iff present; `Content-Type: application/json;charset=utf-8`, `Accept: application/json;charset=utf-8` (match current values exactly). Strip hop-by-hop headers; pass `Content-Length`/body through untouched (stream the request body, don't buffer — module-draft/content payloads can be large; no size limit today, keep none in Go beyond sane server defaults… set `MaxBytesReader` only by explicit decision).
- Method handling: register GET and POST only (parity). Clients use only these (67 POST / 5 GET call sites).
- Response success: copy status + `Content-Type`, stream body (JSON re-serialisation in Next is observable only via whitespace — clients parse JSON, so byte-streaming is safe and faster; verify in contract tests §6).

### 3.2 Error translation (must match byte-shape, not just status)
Current Next behaviour on upstream non-2xx: read body as text, respond upstream-status with `{"error":"Gateway API error: <status> <statusText>","details":"<raw body string>"}`. On network error: 500 `{"error":"Failed to fetch from Gateway","details":"<err>"}`. Implement via `ReverseProxy.ErrorHandler` + `ModifyResponse` that buffers only error bodies (cap buffer, e.g. 1 MiB, to avoid memory abuse) and rewrites. Koios proxy identical shape. Feedback/GitHub errors keep their own shapes (§3.5). Contract tests must cover: upstream envelope error, upstream plain-text error, 404, 401, network failure, empty body.

### 3.3 SSE proxy (`/api/gateway-stream/*`, `GET` only) — highest risk
- `ReverseProxy` with `FlushInterval: -1`, `Transport.ResponseHeaderTimeout: 15s`, **no overall `WriteTimeout`** on this route (server timeouts per-route: clone server or set `WriteTimeout=0` globally and rely on context cancellation). Propagate client disconnect → cancel upstream (default `ReverseProxy` does via request context).
- Response headers exactly: `Content-Type: text/event-stream`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, `X-Accel-Buffering: no`.
- Timeout path → `504 {"error":"Gateway stream connection timed out","details":...,"fallback":"polling"}` (client keys off `fallback`); other upstream errors → 502 same shape; upstream non-2xx → status + `{error,details}` JSON (current behaviour) — preserve. Distinguish timeout via `errors.Is(err, context.DeadlineExceeded)` / `net.Error.Timeout()`.
- Infra: Cloud Run / LB must allow long-lived streaming responses (request timeout ≥ stream lifetime; disable response buffering at any intermediary). Test through the real ingress in staging (§6), not just localhost.

### 3.4 Koios proxy (`/api/koios/*`, `GET|POST`)
- Base by `CARDANO_NETWORK`: `mainnet→https://api.koios.rest/api/v1`, `preprod→https://preprod.koios.rest/api/v1`, `preview→https://preview.koios.rest/api/v1`. No auth header. GET 2xx adds `Cache-Control: public, s-maxage=10, stale-while-revalidate=30`. POST forwards body. Same error translation as §3.2.

### 3.5 Feedback (`/api/feedback`) — the only real handler
Port semantics **including ordering quirks**:
1. `GET` → `{"configured": bool}` (both `GITHUB_TOKEN`+`GITHUB_REPO` set).
2. `POST`: (a) if GitHub unconfigured → `503` (checked **before** auth — keep); (b) missing/non-Bearer `Authorization` → `401 {"error":"Authentication required."}`; (c) auth-check = `POST {GATEWAY_URL}/api/v2/user/dashboard` with `X-API-Key` + forwarded `Authorization`, body `{}` → non-2xx ⇒ `401`; alias from `data.user.alias` (minimal struct, default `"unknown"`); (d) rate limit 3 per alias per 10 min (in-memory map + mutex; same multi-instance caveat as today — do not silently add Redis in this rewrite); (e) parse JSON body (`400` on malformed), require non-empty trimmed `title`+`happened`, caps `title≤100`, `happened/expected≤2000`, `path≤200` (truncate path, reject overlong title/desc with `400`); (f) build GitHub issue: escape `@`→`﹫`, `#`→`﹟` in title/happened/expected, UA summarised to `"<Browser> on <OS>"`, body template with alias/page/version/browser/timestamp, label `user-feedback`, `POST https://api.github.com/repos/{repo}/issues` with `Authorization: Bearer <token>`, `Accept: application/vnd.github+json`, `X-GitHub-Api-Version: 2022-11-28`; (g) GitHub non-2xx → `500 {"error":"Failed to create issue. Please try again later."}`; success → `200 {"ok":true}`.
- Note: `APP_VERSION` env replaces `NEXT_PUBLIC_APP_VERSION`.

### 3.6 Server, config, observability, security
- Startup config validation: required `ANDAMIO_API_KEY`, `ANDAMIO_GATEWAY_URL` (valid URL), `CARDANO_NETWORK∈{mainnet,preprod,preview}`; optional GitHub pair (both-or-none warning), `APP_VERSION`/`BUILD_COMMIT`. Fail fast with clear message; same spirit as Zod schema.
- `log/slog` structured logs: upstream errors (status + path, dev-gated verbose forwarding logs mirror current `console.log` behaviour behind `DEBUG_LOGGING`), feedback GitHub failures, SSE timeouts. Never log `X-API-Key` or JWTs. Request-ID middleware helpful, optional.
- Timeouts: dial/TLS sane defaults; `ResponseHeaderTimeout` 15s for SSE only, default (e.g. 30–60s) for JSON proxies — today JSON proxies effectively have undici's 300s header timeout; a shorter Go timeout is a behaviour change to call out in contract tests against slow-gateway behaviour (client TX register already retries/timeouts at 15s).
- `/api/health`: same JSON, `service":"andamio-frontend"` for parity at cutover (rename later with dashboards updated). `/api/version`: `{version,commit,build_id}` with `build_id = version+"+"+commit`.
- Trust boundary: Go receives user JWTs and forwards them; it must not log/store them. API key only from env/secret manager, never from clients (strip any client-sent `X-API-Key`).

---

## 4. Explicitly NOT ported to Go (stays in React/browser)

| Concern | Where it lives today | Go role |
|---|---|---|
| Wallet connect (Mesh `useWalletList`, CIP-30 + UTXOS social) | `connect-wallet-button.tsx`, `wallet.ts` | None |
| User auth (nonce → sign → validate → JWT) + developer email auth + API-key mgmt | `andamio-auth.ts` (1,472 LOC), `andamio-auth-context.tsx` (wallet-switch logout) | Transport only |
| TX build→sign→submit, 18 tx types, Zod param schemas | `tx/use-transaction.ts`, `transaction-ui.ts`, `transaction-schemas.ts`, `ui/components/tx/*` (~20 components) | Transport only (`POST /tx/*` builds, `POST /tx/register`) |
| TX confirmation: SSE store, polling fallback, indexer fallback, pending-recovery, toasts | `tx-watcher-store.ts`, `tx-polling-fallback.ts`, `tx-indexer-fallback.ts`, `pending-tx-registrations.ts` | Transport only (SSE + `/tx/status/{hash}`) |
| React Query hooks (54 endpoints), status normalisers, draft stores (`module-draft-store`, wizard) | `src/hooks/**`, `src/data/**` | Transport only |
| Tiptap editor, markdown import (`import-parser.ts`, `markdown-to-tiptap.ts`) | `ui/components/editor/**` | None (except `/api/upload` decision) |
| Generated TS types (192) | `data/types/generated/**` | None — Go proxies raw JSON; only feedback needs a 3-field struct |

Consequence: **no Go DTOs for gateway payloads.** This is the biggest simplification — do not generate Go types from the OpenAPI spec for this rewrite; transparent proxying gives parity for free and survives upstream schema changes.

---

## 5. Phased plan

> Estimates assume 1 engineer focused, staging = preprod gateway. Backend port is small; most time goes to contract testing + SSE-through-ingress validation + cutover safety.

### Phase 0 — Decisions & baseline (2–3 days)
- [ ] Decide `/api/upload`: implement (needs storage choice — GCS/S3 + validation per `src/lib/image-validation.ts`: types/size/auth) vs explicitly disable hook in editor. **Blocks Phase 2 scope.**
- [ ] Confirm `/api/koios/*` deletion safety (no callers found) — default: port anyway.
- [ ] Confirm open-proxy parity vs `/api/v2/*` allowlist hardening (§7).
- [ ] Capture golden contracts: script/curl matrix against current Next proxies (each route: success, upstream 4xx/5xx, malformed body, SSE stream+timeout) saved as test fixtures (§6).
- **Exit:** decisions recorded; golden fixtures committed.

### Phase 1 — Go backend skeleton + JSON proxies (3–5 days)
- [ ] `go mod init`, `cmd/server`, config loader (§3.6), mux with `/api/gateway/`, `/api/koios/`, `/api/health`, `/api/version`.
- [ ] Gateway + Koios `ReverseProxy` with §3.1/§3.2 error translation; header strip/inject rules for `X-API-Key`.
- [ ] Dockerfile (distroless/scratch + static binary), `docker-compose`/local run docs; healthcheck.
- **Exit:** `go vet`/`go test ./...` green; manual curl parity vs Phase-0 fixtures for all JSON routes.

### Phase 2 — SSE proxy + feedback + wiring (3–5 days)
- [ ] Gateway-stream proxy (§3.3) with 15s header timeout → 504/fallback semantics.
- [ ] Feedback handler (§3.5) incl. rate limiter + UA/escape helpers (port logic, add unit tests).
- [ ] Frontend wiring with **zero UI code change**: point Next dev/instance at Go (e.g. env `API_BASE` or Next `rewrites()` from `/api/*` → Go in dev/staging only — rewrites config is deployment glue, not UI logic). Update `.env.example` mapping (§1.5).
- [ ] `/api/upload` implement-or-disable per Phase 0 (if implementing: auth check via gateway like feedback, `multipart/form-data`, type/size validation, storage upload, return `{url,key,size,contentType}` matching `useImageUpload`).
- **Exit:** full manual pass in staging: wallet login (CIP-30), browse courses/projects, one TX of each family (mint/build→sign→submit→register→SSE `updated`), feedback submit, alias-exists check, developer API-key pages.

### Phase 3 — Hardening, contract tests, staging↔prod cutover (1 week)
- [ ] Contract test suite (§6) green in CI; SSE-through-ingress soak (Cloud Run) with `useTxStream` + polling fallback forced on/off.
- [ ] Observability: structured logs, error dashboards/alerts on proxy 5xx + SSE 504 rate; verify no secrets in logs.
- [ ] Cutover: route `/api/*` to Go (Cloud Run service / LB rules), keep Next frontend; rollback = flip routing back (Next routes still present). Smoke checklist (§8.4) on prod-preprod.
- [ ] Cleanup (separate PRs): delete Next `route.ts` files + tRPC scaffold + `TRPCReactProvider` wrapper **only after** Phase 4 decision; fix duplicate generated-types single source.
- **Exit:** parity checklist signed off; rollback window closed.

### Phase 4 — Optional: single-artifact hosting (1–2 weeks, post-parity)
- [ ] Static-export/Vite the React app, `embed.FS` into Go binary, serve SPA fallback + `/api/config` runtime config; retire Node runtime. Re-test wallet/editor/TX flows (no behaviour change expected; routing/`next/image`/fonts need equivalents).
- **Exit:** one container serves everything; Next dependency removed.

**Total (Phases 0–3): ~3–4 weeks.** Phase 4 optional. Reimplementing the Andamio gateway itself in Go (indexer/DB/tx-building) is explicitly out of scope — that would be a multi-quarter platform effort.

### 5.1 Scope estimates (pre-kickoff)

Basis: 1 engineer, focused, estimates are **person-days of dev+test** (exclude waiting on reviews/infra provisioning). Three-point ranges: optimistic / likely / pessimistic. Confidence reflects how well the behaviour is understood today; low-confidence rows drive the buffer.

| # | Work item | Optimistic | Likely | Pessimistic | Confidence | Notes |
|---|---|---|---|---|---|---|
| 0.1 | Decisions: `/api/upload` fate, Koios keep/drop, open-proxy vs allowlist | 0.25d | 0.5d | 1d | High | Needs product sign-off; upload branch swings total (see 2.4) |
| 0.2 | Golden fixtures vs current Next proxies (curl matrix, §6) | 0.5d | 1d | 2d | High | Reuse as Go contract tests; cheap insurance |
| 1.1 | Go module, config loader/validation, server skeleton, `/api/health` + `/api/version`, Dockerfile | 1d | 1.5d | 2.5d | High | ~350 LOC; stdlib only |
| 1.2 | Gateway JSON proxy incl. error translation (§3.1–3.2) | 1.5d | 2.5d | 4d | High–Med | ~250 LOC prod + tests; risk is the stringified-`details` shape, not the proxy |
| 1.3 | Koios proxy (§3.4) | 0.25d | 0.5d | 1d | High | ~60 LOC; no callers to verify against |
| 2.1 | SSE gateway-stream proxy (§3.3) incl. localhost test | 1d | 1.5d | 3d | Medium | ~120 LOC; infra behaviour unproven until staging (row 3.2) |
| 2.2 | Feedback handler (§3.5) + unit tests | 1.5d | 2.5d | 4d | High–Med | ~300 LOC; ordering quirks (503-before-auth, rate-limit-before-validation) |
| 2.3 | Frontend→Go wiring (dev/staging routing, env docs) | 0.5d | 1d | 2d | High | **Zero UI LOC changed**; deployment glue only |
| 2.4a | `/api/upload` — *disable* hook path (if chosen) | 0.25d | 0.5d | 1d | High | Editor degrades to URL/paste-off |
| 2.4b | `/api/upload` — *implement* (auth, validation, storage) | 3d | 5d | 8d | **Low** | Storage (GCS/S3), bucket/IAM provisioning, size/type policy undecided — **exclude from base total; add if chosen** |
| 3.1 | Contract test suite + CI (`go vet/test`, golangci-lint) | 1.5d | 2.5d | 4d | High | Builds on 0.2 fixtures; no server tests exist today |
| 3.2 | Staging verification: SSE-through-ingress soak, full manual pass (login, browse, TX per family, feedback, developer pages) | 1.5d | 3d | 5d | Medium | Wallet/TX manual pass is the long pole; gateway latency dependent |
| 3.3 | Observability polish, cutover + rollback runbook, prod smoke | 1d | 2d | 3d | High–Med | Cloud Run routing flip; rollback stays available until sign-off |
| 3.4 | Cleanup PRs (delete Next routes/tRPC post-parity, types dedup) | 0.5d | 1d | 2d | High | Deliberately after cutover |
| **Σ** | **Phases 0–3 base (excl. 2.4b; incl. 2.4a)** | **~10d** | **~17d** | **~30d** | — | **Likely ≈ 17 person-days ≈ 3.5 weeks elapsed** (reviews, staging waits, buffer). Pessimistic bound 30d ≈ 6 weeks elapsed. |
| 4.x | Phase 4 (optional): static-export React + Go `embed.FS` + `/api/config` | 5d | 8d | 12d | Medium | +1.5–2.5 weeks elapsed; routing/`next/image`/fonts equivalents + full retest |

Expected deliverable size: **~1,000–1,400 LOC Go production code** (vs 638 LOC TS today — Go version includes tests-adjacent structure, logging, config) + **~800–1,200 LOC Go tests**. Frontend diff in Phases 0–3: **~0 LOC** (config/routing glue only).

**Critical path:** 0.1 (upload decision) → 1.1 → 1.2 → 2.1 → 3.2 (staging SSE soak) → 3.3 cutover. Everything else parallelises. **Biggest swing factors:** (1) upload decision (+0.5d vs +5d likely), (2) SSE behaviour through Cloud Run ingress (localhost-green, staging-red is the classic failure), (3) gateway error-shape surprises surfacing in 3.2.

**Explicitly excluded from estimates:** reimplementing the Andamio gateway/indexer/DB/tx-builder; templ/HTMX UI rewrite; Redis-backed rate limiting; per-endpoint Go DTOs; JWT validation in Go; any new product features.

---

## 6. Testing strategy

1. **Characterization/contract tests first (Go):** `httptest` fake upstreams asserting (§3): upstream URL+query construction, `X-API-Key` injection, `Authorization` passthrough/absence, body byte-preservation (POST `{}` dashboard, no-body GET, empty-body POST), success passthrough, error-envelope + flat-detail + plain-text translation, network-failure 500 shape, Koios cache header + network base selection, SSE chunk flushing + client-disconnect cancellation + 15s→504 `fallback:"polling"`, feedback matrix (503-unconfigured → 401 → 429 → 400 caps → 200; escape/UA/r
...[truncated 6329 chars]