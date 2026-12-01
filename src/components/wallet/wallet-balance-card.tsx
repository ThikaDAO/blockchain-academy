"use client";

import React from "react";
import { toast } from "sonner";
import { useAddress } from "@meshsdk/react";

import { AndamioText } from "~/components/andamio/andamio-text";
import { AndamioButton } from "~/components/andamio/andamio-button";
import { AndamioCard, AndamioCardContent } from "~/components/andamio/andamio-card";
import { CopyIcon, NextIcon, WalletIcon } from "~/components/icons";
import { formatAda, useWalletBalance } from "~/hooks/wallet/use-wallet-balance";
import { ReceiveDialog } from "./receive-dialog";
import { SendDialog } from "./send-dialog";

/**
 * The wallet, as a single object at the top of Credentials.
 *
 * Balance first because that is the question people open a wallet with; the
 * address second, because it is the answer to "how do I get money here". Send and
 * Receive sit beside the balance rather than in a menu: they are the two actions
 * this object exists for.
 */
export function WalletBalanceCard() {
  const address = useAddress();
  const { lovelace, tokens, singleCopies, isLoading, error } = useWalletBalance();
  const [sendOpen, setSendOpen] = React.useState(false);
  const [receiveOpen, setReceiveOpen] = React.useState(false);

  const copyAddress = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      toast.success("Address copied");
    } catch {
      toast.error("Could not copy the address");
    }
  };

  const shortAddress = address
    ? `${address.slice(0, 12)}…${address.slice(-6)}`
    : "No address";

  return (
    <>
      <AndamioCard>
        <AndamioCardContent className="space-y-4 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <AndamioText variant="small" className="font-mono uppercase tracking-wide text-muted-foreground">
                Balance
              </AndamioText>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold tabular-nums">
                  {isLoading ? "—" : formatAda(lovelace)}
                </span>
                <span className="text-sm text-muted-foreground">ADA</span>
              </div>
              <AndamioText variant="small" className="text-muted-foreground">
                {tokens.length} {tokens.length === 1 ? "token" : "tokens"} ·{" "}
                {singleCopies.length} single-copy
              </AndamioText>
            </div>

            <div className="flex gap-2">
              <AndamioButton size="sm" onClick={() => setSendOpen(true)}>
                Send
              </AndamioButton>
              <AndamioButton
                size="sm"
                variant="outline"
                onClick={() => setReceiveOpen(true)}
              >
                Receive
              </AndamioButton>
            </div>
          </div>

          <button
            onClick={() => void copyAddress()}
            className="border-border hover:bg-muted/50 flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left transition-colors"
            aria-label="Copy wallet address"
          >
            <span className="flex min-w-0 items-center gap-2">
              <WalletIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate font-mono text-xs">{shortAddress}</span>
            </span>
            <CopyIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>

          {error && (
            <AndamioText variant="small" className="text-destructive">
              {error}
            </AndamioText>
          )}
        </AndamioCardContent>
      </AndamioCard>

      <SendDialog open={sendOpen} onOpenChange={setSendOpen} />
      <ReceiveDialog open={receiveOpen} onOpenChange={setReceiveOpen} />
    </>
  );
}

/** One row in the asset list: name, quantity, policy in mono. */
export function WalletAssetRow({
  name,
  quantity,
  policyId,
}: {
  name: string;
  quantity: string;
  policyId: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="bg-muted flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
        <WalletIcon className="h-3.5 w-3.5 text-muted-foreground" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm">{name}</p>
        <p className="truncate font-mono text-[10px] text-muted-foreground">
          {policyId.slice(0, 16)}…
        </p>
      </div>
      <span className="shrink-0 text-sm tabular-nums">{quantity}</span>
    </div>
  );
}

/** Empty state for an empty tab, with a link to where the thing comes from. */
export function WalletAssetEmpty({
  title,
  description,
  href,
  cta,
}: {
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="border-border rounded-md border border-dashed px-4 py-8 text-center">
      <AndamioText className="text-sm font-medium">{title}</AndamioText>
      <AndamioText variant="small" className="mx-auto mt-1 max-w-sm text-muted-foreground">
        {description}
      </AndamioText>
      <a
        href={href}
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        {cta}
        <NextIcon className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
