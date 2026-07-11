"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { shorten } from "@/lib/utils";

export function WalletSection() {
  const account = useCurrentAccount();

  return (
    <div className="flex items-center gap-3">
      {account ? (
        <span className="hidden rounded-md bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 sm:inline">
          {shorten(account.address, 6, 4)}
        </span>
      ) : null}
      <ConnectButton connectText="Connect Wallet" />
    </div>
  );
}
