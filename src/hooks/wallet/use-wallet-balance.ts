"use client";

import React from "react";
import { useAssets, useLovelace } from "@meshsdk/react";

import { env } from "~/env";

export interface WalletToken {
  unit: string;
  policyId: string;
  /** Decoded asset name when it is printable, otherwise the hex suffix. */
  name: string;
  quantity: bigint;
  /** The Andamio access token: the one asset the app can name with certainty. */
  isAccessToken: boolean;
}

export interface WalletBalance {
  /** Lovelace as a bigint, exact. */
  lovelace: bigint;
  /** Fungible-looking assets: anything held in more than one copy. */
  tokens: WalletToken[];
  /**
   * Assets held exactly once: NFTs, credentials, access tokens.
   *
   * A heuristic, stated as one: without on-chain metadata there is no reliable
   * way to tell a one-of-one NFT from a fungible token you happen to hold exactly
   * one of. The UI names it NFTs because that is what it almost always is, and
   * labels the one case it can prove.
   */
  singleCopies: WalletToken[];
  isLoading: boolean;
  error: string | null;
}

function decodeName(hex: string): string {
  if (!hex) return "(no name)";
  try {
    const bytes = new Uint8Array(
      hex.match(/.{1,2}/g)?.map((b) => parseInt(b, 16)) ?? [],
    );
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    // Printable ASCII only: plenty of assets carry binary names.
    return /^[\x20-\x7e]+$/.test(text) ? text : hex.slice(0, 12);
  } catch {
    return hex.slice(0, 12);
  }
}

/**
 * The wallet's own view of itself.
 *
 * Read through Mesh's hooks, which read what the extension reports, rather than
 * through the gateway: balances are the wallet's to know, they change without the
 * app's involvement, and querying an indexer for them would spend gateway quota
 * on data already in the browser.
 *
 * The trade-off is freshness: these reflect the wallet's last report. After a
 * send, the extension updates and so do they.
 */
export function useWalletBalance(): WalletBalance {
  const lovelaceRaw = useLovelace();
  const assets = useAssets();
  const [error, setError] = React.useState<string | null>(null);

  return React.useMemo(() => {
    let lovelace = BigInt(0);
    let tokens: WalletToken[] = [];
    let singleCopies: WalletToken[] = [];

    try {
      lovelace = BigInt(lovelaceRaw ?? "0");
      for (const asset of assets ?? []) {
        const quantity = BigInt(asset.quantity || "0");
        if (quantity <= BigInt(0)) continue;
        const entry: WalletToken = {
          unit: asset.unit,
          policyId: asset.policyId,
          name: decodeName(asset.assetName ?? ""),
          quantity,
          isAccessToken:
            asset.policyId === env.NEXT_PUBLIC_ACCESS_TOKEN_POLICY_ID,
        };
        if (quantity === BigInt(1)) singleCopies.push(entry);
        else tokens.push(entry);
      }
      tokens = tokens.sort((a, b) => (a.name > b.name ? 1 : -1));
      singleCopies = singleCopies.sort((a, b) => (a.name > b.name ? 1 : -1));
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not read the wallet",
      );
    }

    return {
      lovelace,
      tokens,
      singleCopies,
      // Mesh reports undefined until the wallet answers.
      isLoading: lovelaceRaw === undefined && assets === undefined,
      error,
    };
  }, [lovelaceRaw, assets, error]);
}

/** Format lovelace as ADA with a fixed number of decimals, without float drift. */
export function formatAda(lovelace: bigint, decimals = 2): string {
  const whole = lovelace / BigInt(1_000_000);
  const fraction = lovelace % BigInt(1_000_000);
  const frac = fraction.toString().padStart(6, "0").slice(0, decimals);
  const wholeWithCommas = whole
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimals > 0 ? `${wholeWithCommas}.${frac}` : wholeWithCommas;
}

/** A token quantity, trimmed to something a person can read. */
export function formatQuantity(quantity: bigint): string {
  const value = quantity.toString();
  if (value.length <= 6) return value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${value.slice(0, 4)}…${value.slice(-3)}`;
}
