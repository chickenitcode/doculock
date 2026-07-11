"use client";

import { useState } from "react";
import Link from "next/link";
import { useSuiClient } from "@mysten/dapp-kit";
import { Header } from "@/components/Header";
import { StatusMessage } from "@/components/StatusMessage";
import { VerificationResultCard } from "@/components/VerificationResultCard";
import { VerifyCard } from "@/components/VerifyCard";
import { hashFileSha256 } from "@/lib/hash";
import { parseDocumentObjectData, ParsedDocumentObject } from "@/lib/sui";

type VerifyState = {
  isMatch: boolean;
  uploadedHashHex: string;
  document: ParsedDocumentObject;
};

export default function VerifyPage() {
  const client = useSuiClient();
  const [objectId, setObjectId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [status, setStatus] = useState<{ kind: "info" | "success" | "error"; text: string } | null>(null);
  const [result, setResult] = useState<VerifyState | null>(null);

  const onVerify = async () => {
    if (!objectId.trim()) {
      setStatus({ kind: "error", text: "Document object ID is required." });
      return;
    }
    if (!file) {
      setStatus({ kind: "error", text: "Upload a file to verify." });
      return;
    }

    setResult(null);
    setIsVerifying(true);
    setStatus({ kind: "info", text: "Fetching on-chain document and hashing file..." });

    try {
      const [objectResponse, localHash] = await Promise.all([
        client.getObject({
          id: objectId.trim(),
          options: {
            showContent: true,
            showOwner: true,
            showType: true,
          },
        }),
        hashFileSha256(file),
      ]);

      if (!objectResponse.data) {
        throw new Error("Object not found on testnet.");
      }

      const document = parseDocumentObjectData(objectId.trim(), objectResponse.data);

      if (!document.hashBytes) {
        throw new Error("Could not parse hash from on-chain document object.");
      }

      const isMatch =
        document.hashBytes.length === localHash.bytes.length &&
        document.hashBytes.every((value, index) => value === localHash.bytes[index]);

      setResult({
        isMatch,
        uploadedHashHex: localHash.hex,
        document,
      });
      setStatus({
        kind: isMatch ? "success" : "error",
        text: isMatch ? "Document verified successfully." : "File does not match on-chain document hash.",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Verification failed.";
      setStatus({ kind: "error", text: message });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-10 sm:px-6">
        <section className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Verify Document</h1>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Re-hash your file in-browser and compare it against the stored on-chain proof.
          </p>
          <div className="mt-5">
            <Link
              href="/"
              className="inline-flex rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Back to Notarization
            </Link>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <VerifyCard
            objectId={objectId}
            onObjectIdChange={setObjectId}
            file={file}
            onFileChange={setFile}
            onVerify={onVerify}
            verifying={isVerifying}
          />
          <section className="space-y-4">
            {status ? <StatusMessage variant={status.kind} text={status.text} /> : null}
            {result ? (
              <VerificationResultCard
                isMatch={result.isMatch}
                document={result.document}
                uploadedHashHex={result.uploadedHashHex}
              />
            ) : (
              <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                Verification details will appear here.
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
