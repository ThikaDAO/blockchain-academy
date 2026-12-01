"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { AndamioButton } from "~/components/andamio/andamio-button";
import { ConnectWalletButton } from "~/components/auth/connect-wallet-button";
import { ConfirmDialog } from "~/components/ui/confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  CheckIcon,
  CopyIcon,
  DarkModeIcon,
  LightModeIcon,
  LogOutIcon,
  WalletIcon,
} from "~/components/icons";
import { useAndamioAuth } from "~/hooks/auth/use-andamio-auth";
import { truncateWalletAddress } from "~/config";
import { cn } from "~/lib/utils";

export interface ProfileMenuProps {
  /**
   * - "sidebar": alias beside a round avatar, for the bottom of the rail
   * - "header": avatar only, for the mobile header
   */
  variant?: "sidebar" | "header";
  /** Called after signing out, e.g. to close a mobile drawer. */
  onSignOut?: () => void;
  className?: string;
}

/**
 * The one place identity lives.
 *
 * Wallet name, auth state and the access-token alias used to be printed in the
 * top bar while the alias, address and sign-out sat in the sidebar footer, so
 * the same facts appeared in three places and theme lived in a fourth. Everything
 * a person needs about themselves is here now, and the chrome around it carries
 * navigation only.
 *
 * Signed out, this is the single sign-in surface: the top bar's extra "Sign In"
 * button is gone with it.
 */
export function ProfileMenu({
  variant = "sidebar",
  onSignOut,
  className,
}: ProfileMenuProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const {
    isAuthenticated,
    user,
    authError,
    popupBlocked,
    authenticate,
    logout,
  } = useAndamioAuth();
  const [mounted, setMounted] = React.useState(false);
  const [confirmSignOut, setConfirmSignOut] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isHeader = variant === "header";
  // The address lives on whichever network the app is pointed at.
  const explorerBase =
    process.env.NEXT_PUBLIC_CARDANO_NETWORK === "mainnet"
      ? "https://cardanoscan.io"
      : "https://preprod.cardanoscan.io";

  if (!isAuthenticated || !user) {
    return (
      <div className={cn(isHeader ? "" : "w-full", className)}>
        <ConnectWalletButton
          label="Sign In"
          className={isHeader ? "h-8 px-2 text-xs" : "h-9 w-full text-sm"}
        />
        {popupBlocked && (
          <button
            onClick={() => void authenticate()}
            className="text-destructive mt-1 text-[11px] underline underline-offset-2"
          >
            Retry sign in
          </button>
        )}
      </div>
    );
  }

  const alias = user.accessTokenAlias ?? "Signed in";
  const address = user.cardanoBech32Addr;
  const initial = alias.trim().charAt(0).toUpperCase() || "?";

  /** Green when authenticated, red when the session is broken, muted otherwise. */
  const stateDot = authError
    ? "bg-destructive"
    : isAuthenticated
      ? "bg-success-foreground"
      : "bg-muted-foreground";

  const handleSignOut = () => {
    logout("sign_out");
    onSignOut?.();
    router.push("/");
  };

  const copyAddress = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      toast.success("Wallet address copied");
    } catch {
      toast.error("Could not copy the address");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <AndamioButton
          variant="ghost"
          size="sm"
          className={cn(
            "hover:bg-sidebar-accent h-9 gap-2 px-2",
            isHeader ? "w-9 justify-center px-0" : "w-full justify-start",
            className,
          )}
          aria-label={`Account menu for ${alias}`}
        >
          <span className="bg-primary text-primary-foreground relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold">
            {initial}
            <span
              className={cn(
                "ring-sidebar absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full ring-2",
                stateDot,
              )}
            />
          </span>
          {!isHeader && (
            <span className="text-sidebar-foreground min-w-0 flex-1 truncate text-left text-sm">
              {alias}
            </span>
          )}
        </AndamioButton>
      </DropdownMenuTrigger>

      <DropdownMenuContent align={isHeader ? "end" : "start"} className="w-64">
        <DropdownMenuLabel className="space-y-1 font-normal">
          <span className="text-foreground block truncate text-sm font-semibold">
            {alias}
          </span>
          {address && (
            <span className="text-muted-foreground block truncate font-mono text-[11px]">
              {truncateWalletAddress(address)}
            </span>
          )}
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {address && (
          <DropdownMenuItem onClick={() => void copyAddress()}>
            <CopyIcon className="mr-2 h-4 w-4" />
            Copy wallet address
          </DropdownMenuItem>
        )}
        {address && (
          <DropdownMenuItem
            onClick={() =>
              window.open(`${explorerBase}/address/${address}`, "_blank")
            }
          >
            <WalletIcon className="mr-2 h-4 w-4" />
            View wallet
          </DropdownMenuItem>
        )}

        <DropdownMenuItem
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          {mounted && resolvedTheme === "dark" ? (
            <LightModeIcon className="mr-2 h-4 w-4" />
          ) : (
            <DarkModeIcon className="mr-2 h-4 w-4" />
          )}
          Switch to {mounted && resolvedTheme === "dark" ? "light" : "dark"}{" "}
          mode
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={(event) => {
            event.preventDefault();
            setConfirmSignOut(true);
          }}
          className="text-destructive focus:text-destructive"
        >
          <LogOutIcon className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>

      {/* Kept outside the menu: a dialog nested in a dropdown fights it for focus. */}
      <ConfirmDialog
        open={confirmSignOut}
        onOpenChange={setConfirmSignOut}
        title="Sign Out?"
        description="You will need to reconnect your wallet and sign in again to continue."
        confirmText="Sign Out"
        variant="destructive"
        onConfirm={handleSignOut}
      />
    </DropdownMenu>
  );
}
