"use client";

import { useState } from "react";
import { useCurrentAccount, useSignAndExecuteTransaction, useSignTransaction, useSuiClient } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ResultCard } from "@/components/ResultCard";
import { StatusMessage } from "@/components/StatusMessage";
import { UploadCard } from "@/components/UploadCard";
import { WalletStatusCard } from "@/components/WalletStatusCard";
import { hashFileSha256 } from "@/lib/hash";
import { FUNCTION_NAME, MODULE_NAME, NETWORK, PACKAGE_ID } from "@/lib/sui";

type NotarizeResult = {
  digest: string;
  objectId: string | null;
  fileName: string;
  hashHex: string;
};

export default function Home() {
  const account = useCurrentAccount();
  const client = useSuiClient();
  const { mutateAsync: signAndExecuteTransaction } = useSignAndExecuteTransaction();
  const { mutateAsync: signTransaction } = useSignTransaction();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<{ text: string; kind: "info" | "success" | "error" } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<NotarizeResult | null>(null);

  const handleNotarize = async () => {
    if (!account) {
      setStatus({ kind: "error", text: "Connect your wallet before notarizing." });
      return;
    }
    if (!selectedFile) {
      setStatus({ kind: "error", text: "Select a file first." });
      return;
    }
    if (PACKAGE_ID === "YOUR_PACKAGE_ID") {
      setStatus({ kind: "error", text: "Set NEXT_PUBLIC_PACKAGE_ID in your environment." });
      return;
    }

    setResult(null);
    setIsSubmitting(true);
    setStatus({ kind: "info", text: "Hashing file and preparing transaction..." });

    try {
      const hashed = await hashFileSha256(selectedFile);
      const tx = new Transaction();
      const walrusBlobId: string | null = null;

      const [documentRecord] = tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::${FUNCTION_NAME}`,
        arguments: [
          tx.pure.vector("u8", hashed.bytes),
          tx.pure.string(selectedFile.name),
          tx.pure("option<string>", walrusBlobId),
          tx.object.clock(),
        ],
      });
      tx.transferObjects([documentRecord], tx.pure.address(account.address));

      console.debug("[DocuLock] create_document params", {
        packageId: PACKAGE_ID,
        fileName: selectedFile.name,
        hashBytes: hashed.bytes,
        walrusBlobId,
      });
      console.debug("[DocuLock] PTB snapshot", tx.getData());

      let execution: {
        digest: string;
        objectChanges?: { type?: string; objectId?: string }[] | null;
      };
      try {
        execution = await signAndExecuteTransaction({
          transaction: tx,
          chain: `sui:${NETWORK}`,
        });
        console.debug("[DocuLock] signAndExecuteTransaction result", execution);
      } catch {
        // Fallback for wallets/extensions that fail on signAndExecuteTransactionBlock.
        const signed = await signTransaction({
          transaction: tx,
          chain: `sui:${NETWORK}`,
        });

        execution = await client.executeTransactionBlock({
          transactionBlock: signed.bytes,
          signature: signed.signature,
          options: {
            showObjectChanges: true,
            showEffects: true,
          },
        });
        console.debug("[DocuLock] signTransaction fallback result", execution);
      }

      console.debug("[DocuLock] object changes", execution.objectChanges ?? []);

      const createdObject =
        execution.objectChanges?.find((change) => change.type === "created" && !!change.objectId) ?? null;

      setResult({
        digest: execution.digest,
        objectId: createdObject?.objectId ?? null,
        fileName: selectedFile.name,
        hashHex: hashed.hex,
      });
      setStatus({ kind: "success", text: "Document notarized successfully." });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : `Transaction failed: ${JSON.stringify(error, Object.getOwnPropertyNames(error ?? {}))}`;
      setStatus({ kind: "error", text: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-10 sm:px-6">
        <WalletStatusCard />
        <section className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">DocuLock</h1>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Timestamp and verify document authenticity on Sui.
          </p>
          <div className="mt-5">
            <Link
              href="/verify"
              className="inline-flex rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Go to Verification Page
            </Link>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <UploadCard
            file={selectedFile}
            onFileChange={setSelectedFile}
            disabled={!account}
            onSubmit={handleNotarize}
            submitting={isSubmitting}
          />

          <section className="space-y-4">
            {!account ? (
              <StatusMessage variant="error" text="Wallet not connected. Connect a Sui wallet to notarize." />
            ) : null}
            {status ? <StatusMessage variant={status.kind} text={status.text} /> : null}
            {result ? (
              <ResultCard
                digest={result.digest}
                objectId={result.objectId}
                filename={result.fileName}
                hashHex={result.hashHex}
              />
            ) : (
              <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                Your transaction result will appear here after successful notarization.
              </div>
            )}
          </section>
        </div>

        <section className="mt-10 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Upload a file and compute SHA-256 in your browser.</li>
            <li>Sign a PTB transaction calling `{FUNCTION_NAME}` in your Move module.</li>
            <li>Store the document proof on-chain and keep the transaction receipt.</li>
          </ol>
        </section>
      </main>
    </div>
  );
}
