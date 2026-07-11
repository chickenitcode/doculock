"use client";

import { useCurrentAccount, useCurrentWallet } from "@mysten/dapp-kit";
import { NETWORK } from "@/lib/sui";
import { shorten } from "@/lib/utils";

export function WalletStatusCard() {
  const account = useCurrentAccount();
  const walletState = useCurrentWallet();
  const walletName = walletState.currentWallet?.name ?? "Not connected";

  const supportsSignTransaction =
    walletState.isConnected &&
    Boolean(walletState.currentWallet?.features["sui:signTransaction"] || walletState.currentWallet?.features["sui:signTransactionBlock"]);

  return (
    <section className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Wallet Status</h2>
      <div className="mt-3 grid gap-2 text-sm text-zinc-700 dark:text-zinc-300 sm:grid-cols-2">
        <p>
          <span className="font-medium">Wallet:</span> {walletName}
        </p>
        <p>
          <span className="font-medium">Connection:</span> {walletState.connectionStatus}
        </p>
        <p>
          <span className="font-medium">Address:</span> {account ? shorten(account.address, 10, 8) : "N/A"}
        </p>
        <p>
          <span className="font-medium">Target Network:</span> {NETWORK}
        </p>
      </div>

      {walletState.isConnected && !supportsSignTransaction ? (
        <p className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
          Connected wallet does not advertise signing features needed for notarization. Try a different Sui wallet.
        </p>
      ) : null}
    </section>
  );
}
