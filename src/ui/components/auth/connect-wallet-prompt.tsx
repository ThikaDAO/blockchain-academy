"use client";

import { ConnectWalletButton } from "~/ui/components/auth/connect-wallet-button";

export function ConnectWalletPrompt({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ConnectWalletButton />
    </div>
  );
}
