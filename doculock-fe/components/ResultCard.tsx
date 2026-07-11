"use client";

import { NETWORK } from "@/lib/sui";
import { shorten } from "@/lib/utils";

type ResultCardProps = {
  digest: string;
  objectId?: string | null;
  filename: string;
  hashHex: string;
};

async function copyToClipboard(value: string) {
  await navigator.clipboard.writeText(value);
}

export function ResultCard({ digest, objectId, filename, hashHex }: ResultCardProps) {
  const explorerTx = `https://suiexplorer.com/txblock/${digest}?network=${NETWORK}`;
  const explorerObject = objectId
    ? `https://suiexplorer.com/object/${objectId}?network=${NETWORK}`
    : null;

  return (
    <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/30">
      <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-300">Notarization Success</h3>
      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-emerald-900 dark:text-emerald-200">File name</dt>
          <dd className="text-emerald-700 dark:text-emerald-400">{filename}</dd>
        </div>
        <div>
          <dt className="font-medium text-emerald-900 dark:text-emerald-200">Transaction digest</dt>
          <dd className="flex flex-wrap items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <code>{shorten(digest, 12, 8)}</code>
            <button
              type="button"
              onClick={() => copyToClipboard(digest)}
              className="rounded border border-emerald-300 px-2 py-1 text-xs dark:border-emerald-800"
            >
              Copy
            </button>
            <a href={explorerTx} target="_blank" rel="noreferrer" className="underline">
              Explorer
            </a>
          </dd>
        </div>
        {objectId ? (
          <div>
            <dt className="font-medium text-emerald-900 dark:text-emerald-200">Created object ID</dt>
            <dd className="flex flex-wrap items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <code>{shorten(objectId, 12, 8)}</code>
              <button
                type="button"
                onClick={() => copyToClipboard(objectId)}
                className="rounded border border-emerald-300 px-2 py-1 text-xs dark:border-emerald-800"
              >
                Copy
              </button>
              {explorerObject ? (
                <a href={explorerObject} target="_blank" rel="noreferrer" className="underline">
                  Explorer
                </a>
              ) : null}
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="font-medium text-emerald-900 dark:text-emerald-200">SHA-256</dt>
          <dd className="break-all font-mono text-xs text-emerald-700 dark:text-emerald-400">
            {shorten(hashHex, 18, 16)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
