"use client";

import React from "react";
import { toast } from "sonner";
import { useAddress } from "@meshsdk/react";

import { AndamioText } from "~/components/andamio/andamio-text";
import { AndamioButton } from "~/components/andamio/andamio-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { CopyIcon, ExternalLinkIcon, WalletIcon } from "~/components/icons";

export interface ReceiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Receive: the address, in a form you can copy or check on an explorer.
 *
 * Deliberately not a QR image: it would mean a new dependency and a new asset
 * pipeline for something a paste-into-wallet flow does not need yet. The address
 * is selectable, copyable, and opens in the block explorer the app is pointed at.
 */
export function ReceiveDialog({ open, onOpenChange }: ReceiveDialogProps) {
  const address = useAddress();

  const explorerBase =
    process.env.NEXT_PUBLIC_CARDANO_NETWORK === "mainnet"
      ? "https://cardanoscan.io"
      : "https://preprod.cardanoscan.io";

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      toast.success("Address copied");
    } catch {
      toast.error("Could not copy the address");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Receive</DialogTitle>
          <DialogDescription>
            Send ADA or tokens to this address, on the{" "}
            {process.env.NEXT_PUBLIC_CARDANO_NETWORK ?? "preprod"} network.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="bg-muted/50 rounded-md p-3">
            <AndamioText variant="small" className="mb-1 text-muted-foreground">
              Your address
            </AndamioText>
            <p className="font-mono text-xs break-all">{address ?? "Not connected"}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <AndamioButton className="flex-1" onClick={() => void copy()} disabled={!address}>
              <CopyIcon className="mr-2 h-4 w-4" />
              Copy address
            </AndamioButton>
            {address && (
              <AndamioButton
                variant="outline"
                className="flex-1"
                onClick={() => window.open(`${explorerBase}/address/${address}`, "_blank")}
              >
                <ExternalLinkIcon className="mr-2 h-4 w-4" />
                Open in explorer
              </AndamioButton>
            )}
          </div>

          <div className="flex items-start gap-2 text-muted-foreground">
            <WalletIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <AndamioText variant="small">
              Only send assets on this network. Anything sent from another network is
              unrecoverable.
            </AndamioText>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
