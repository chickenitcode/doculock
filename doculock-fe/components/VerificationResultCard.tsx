import { bytesToHex } from "@/lib/hash";
import { ParsedDocumentObject } from "@/lib/sui";
import { formatTimestampMs, shorten } from "@/lib/utils";

type VerificationResultCardProps = {
  isMatch: boolean;
  document: ParsedDocumentObject;
  uploadedHashHex: string;
};

export function VerificationResultCard({ isMatch, document, uploadedHashHex }: VerificationResultCardProps) {
  return (
    <section
      className={`rounded-xl border p-5 shadow-sm ${
        isMatch
          ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
          : "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30"
      }`}
    >
      <h3
        className={`text-lg font-semibold ${isMatch ? "text-emerald-800 dark:text-emerald-300" : "text-red-800 dark:text-red-300"}`}
      >
        {isMatch ? "MATCH - Document Verified" : "NOT MATCH - File differs from on-chain proof"}
      </h3>
      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">Owner</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">{document.owner ? shorten(document.owner, 10, 8) : "N/A"}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">Filename</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">{document.filename ?? "N/A"}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">Created At</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">{formatTimestampMs(document.createdAtMs)}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">Walrus Blob ID</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">{document.walrusBlobId ?? "None"}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">On-chain hash</dt>
          <dd className="break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
            {document.hashBytes ? bytesToHex(document.hashBytes) : "N/A"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 dark:text-zinc-100">Uploaded hash</dt>
          <dd className="break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">{uploadedHashHex}</dd>
        </div>
      </dl>
    </section>
  );
}
