import Link from "next/link";
import { WalletSection } from "./WalletSection";

export function Header() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          DocuLock
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href="/verify"
            className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Verify
          </Link>
          <WalletSection />
        </nav>
      </div>
    </header>
  );
}
