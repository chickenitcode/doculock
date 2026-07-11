"use client";

import { ChangeEvent } from "react";
import { formatFileSize } from "@/lib/utils";

type UploadCardProps = {
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
  onSubmit: () => void;
  submitting?: boolean;
};

export function UploadCard({ file, onFileChange, disabled = false, onSubmit, submitting = false }: UploadCardProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextFile = event.target.files?.[0] ?? null;
    onFileChange(nextFile);
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Upload & Notarize</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Upload a document to compute SHA-256 and store proof on Sui testnet.
      </p>

      <label className="mt-4 block cursor-pointer rounded-lg border border-dashed border-zinc-300 p-4 text-sm transition hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">Choose file</span>
        <input type="file" className="mt-3 block w-full text-sm" onChange={handleChange} disabled={disabled} />
      </label>

      {file ? (
        <div className="mt-4 rounded-md bg-zinc-50 p-3 text-sm dark:bg-zinc-800/80">
          <p className="font-medium text-zinc-900 dark:text-zinc-100">{file.name}</p>
          <p className="text-zinc-600 dark:text-zinc-400">{formatFileSize(file.size)}</p>
        </div>
      ) : null}

      <button
        type="button"
        onClick={onSubmit}
        disabled={disabled || !file || submitting}
        className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-300"
      >
        {submitting ? "Notarizing..." : "Notarize Document"}
      </button>
    </section>
  );
}
