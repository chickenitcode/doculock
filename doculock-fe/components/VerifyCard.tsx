"use client";

import { ChangeEvent } from "react";

type VerifyCardProps = {
  objectId: string;
  onObjectIdChange: (value: string) => void;
  file: File | null;
  onFileChange: (file: File | null) => void;
  onVerify: () => void;
  verifying?: boolean;
};

export function VerifyCard({
  objectId,
  onObjectIdChange,
  file,
  onFileChange,
  onVerify,
  verifying = false,
}: VerifyCardProps) {
  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] ?? null;
    onFileChange(next);
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Verify Document</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Provide a document object ID and upload the file to verify authenticity.
      </p>

      <label className="mt-4 block text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Document Object ID
        <input
          type="text"
          value={objectId}
          onChange={(event) => onObjectIdChange(event.target.value)}
          placeholder="0x..."
          className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-500"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-zinc-800 dark:text-zinc-200">
        File
        <input type="file" className="mt-2 block w-full text-sm" onChange={handleFile} />
      </label>

      <button
        type="button"
        onClick={onVerify}
        disabled={verifying || !file || !objectId.trim()}
        className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-300"
      >
        {verifying ? "Verifying..." : "Verify Document"}
      </button>
    </section>
  );
}
