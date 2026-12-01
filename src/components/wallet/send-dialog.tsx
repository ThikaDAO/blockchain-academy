"use client";

import React from "react";
import { toast } from "sonner";
import { useWallet } from "@meshsdk/react";

import { env } from "~/env";
import { formatAda, useWalletBalance } from "~/hooks/wallet/use-wallet-balance";
import { AndamioText } from "~/components/andamio/andamio-text";
import { AndamioButton } from "~/components/andamio/andamio-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { ExternalLinkIcon } from "~/components/icons";
import { getWalletAddressBech32 } from "~/lib/wallet-address";

export interface SendDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Bech32 Cardano addresses: mainnet addr1…, testnet addr_test1… */
const ADDRESS_PATTERN = /^addr(_test)?1[02-9ac-hj-np-z]{20,}$/;

type Phase = "idle" | "building" | "signing" | "submitted";

/**
 * Send ADA to an address.
 *
 * Scope is deliberately one thing: ADA. Tokens need asset selection, decimal
 * handling per asset and a minimum-ADA conversation of their own, and a send
 * dialog that gets those half-right loses people's assets.
 *
 * The transaction is built with the wallet's own UTxOs and change address, so
 * the wallet signs an input set it recognises, and the fee comes from the builder
 * rather than from a guess.
 */
export function SendDialog({ open, onOpenChange }: SendDialogProps) {
  const { wallet, connected } = useWallet();
  const { lovelace } = useWalletBalance();

  const [recipient, setRecipient] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [txHash, setTxHash] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const reset = () => {
    setRecipient("");
    setAmount("");
    setPhase("idle");
    setTxHash(null);
    setError(null);
  };

  const parsedAmount = Number(amount);
  const amountLovelace = Number.isFinite(parsedAmount)
    ? BigInt(Math.round(parsedAmount * 1_000_000))
    : BigInt(0);
  const addressValid = ADDRESS_PATTERN.test(recipient.trim());
  const amountValid = amountLovelace > BigInt(0);
  // Leave headroom for the fee; the builder rejects the rest.
  const hasFunds = amountLovelace > BigInt(0) && amountLovelace < lovelace;
  const canSend = connected && addressValid && amountValid && hasFunds && phase === "idle";

  const send = async () => {
    if (!wallet || !canSend) return;
    setError(null);
    try {
      setPhase("building");
      // Loaded lazily: @meshsdk/core is large and most visits never send.
      const { BlockfrostProvider, MeshTxBuilder } = await import("@meshsdk/core");
      const projectId = env.NEXT_PUBLIC_BLOCKFROST_PROJECT_ID;
      if (!projectId) {
        throw new Error("No Blockfrost project id is configured for this build");
      }
      const provider = new BlockfrostProvider(projectId);

      // Ask the provider for the UTxOs behind this address: v2's wallet returns
      // serialised strings here, which the builder cannot spend, and the provider
      // already knows the address.
      const changeAddress = await getWalletAddressBech32(wallet);
      const utxos = await provider.fetchAddressUTxOs(changeAddress);

      const unsignedTx = await new MeshTxBuilder({
        fetcher: provider,
        submitter: provider,
      })
        .txOut(recipient.trim(), [
          { unit: "lovelace", quantity: amountLovelace.toString() },
        ])
        .changeAddress(changeAddress)
        .selectUtxosFrom(utxos)
        .complete();

      setPhase("signing");
      // partialSign: the wallet signs its own inputs and the app never sees keys.
      const signedTx = await wallet.signTx(unsignedTx, true);
      const hash = await wallet.submitTx(signedTx);

      setTxHash(hash);
      setPhase("submitted");
      toast.success("Transaction submitted");
    } catch (caught) {
      setPhase("idle");
      const message =
        caught instanceof Error ? caught.message : "The wallet rejected the transaction";
      setError(message);
      toast.error("Transaction not sent", { description: message });
    }
  };

  const explorerBase =
    env.NEXT_PUBLIC_CARDANO_NETWORK === "mainnet"
      ? "https://cardanoscan.io"
      : "https://preprod.cardanoscan.io";

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (phase === "building" || phase === "signing") return;
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Send ADA</DialogTitle>
          <DialogDescription>
            {formatAda(lovelace)} ADA available in this wallet.
          </DialogDescription>
        </DialogHeader>

        {phase === "submitted" && txHash ? (
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-md p-3">
              <AndamioText variant="small" className="mb-1 text-muted-foreground">
                Transaction
              </AndamioText>
              <p className="font-mono text-xs break-all">{txHash}</p>
            </div>
            <div className="flex gap-2">
              <AndamioButton
                variant="outline"
                className="flex-1"
                onClick={() => window.open(`${explorerBase}/transaction/${txHash}`, "_blank")}
              >
                <ExternalLinkIcon className="mr-2 h-4 w-4" />
                Open in explorer
              </AndamioButton>
              <AndamioButton
                className="flex-1"
                onClick={() => {
                  reset();
                  onOpenChange(false);
                }}
              >
                Done
              </AndamioButton>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="send-recipient" className="text-sm font-medium">
                To address
              </label>
              <input
                id="send-recipient"
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="addr1…"
                autoComplete="off"
                spellCheck={false}
                className="border-border bg-background h-10 w-full rounded-md border px-3 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {recipient.length > 0 && !addressValid && (
                <AndamioText variant="small" className="text-destructive">
                  That is not a Cardano address.
                </AndamioText>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="send-amount" className="text-sm font-medium">
                Amount (ADA)
              </label>
              <input
                id="send-amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                inputMode="decimal"
                placeholder="0.00"
                className="border-border bg-background h-10 w-full rounded-md border px-3 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {amount.length > 0 && !amountValid && (
                <AndamioText variant="small" className="text-destructive">
                  Enter an amount above zero.
                </AndamioText>
              )}
              {amountValid && !hasFunds && (
                <AndamioText variant="small" className="text-destructive">
                  That is more than this wallet holds, before fees.
                </AndamioText>
              )}
            </div>

            {error && (
              <AndamioText variant="small" className="text-destructive">
                {error}
              </AndamioText>
            )}

            <AndamioButton className="w-full" disabled={!canSend} onClick={() => void send()}>
              {phase === "building"
                ? "Building transaction…"
                : phase === "signing"
                  ? "Waiting for your wallet…"
                  : `Send ${amountValid ? `${amount} ADA` : "ADA"}`}
            </AndamioButton>

            <AndamioText variant="small" className="text-muted-foreground">
              Your wallet shows the fee before you sign. Nothing leaves the wallet
              without your approval.
            </AndamioText>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
