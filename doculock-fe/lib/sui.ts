export const PACKAGE_ID = process.env.NEXT_PUBLIC_PACKAGE_ID ?? "YOUR_PACKAGE_ID";
export const MODULE_NAME = "doculock";
export const FUNCTION_NAME = "create_document";
export const CLOCK_OBJECT_ID = "0x6";
export const NETWORK = process.env.NEXT_PUBLIC_SUI_NETWORK ?? "testnet";

export type ParsedDocumentObject = {
  objectId: string;
  owner: string | null;
  filename: string | null;
  hashBytes: number[] | null;
  createdAtMs: string | number | null;
  walrusBlobId: string | null;
};

function parseHashField(value: unknown): number[] | null {
  if (!Array.isArray(value)) return null;
  if (!value.every((item) => typeof item === "number")) return null;
  return value;
}

function parseWalrusField(value: unknown): string | null {
  if (!value) return null;

  if (typeof value === "string") return value;

  if (typeof value === "object") {
    const maybeVec = (value as { vec?: unknown }).vec;
    if (Array.isArray(maybeVec) && maybeVec.length > 0 && typeof maybeVec[0] === "string") {
      return maybeVec[0];
    }
  }

  return null;
}

export function parseDocumentObjectData(objectId: string, data?: any | null): ParsedDocumentObject {
  const content = data?.content;
  const fields = content && typeof content === "object" ? (content.fields as Record<string, unknown>) : null;

  let owner: string | null = null;
  if (typeof data?.owner === "string") {
    owner = data.owner;
  } else if (data?.owner && typeof data.owner === "object" && "AddressOwner" in data.owner) {
    owner = String(data.owner.AddressOwner);
  }

  return {
    objectId,
    owner,
    filename: typeof fields?.filename === "string" ? fields.filename : null,
    hashBytes: parseHashField(fields?.hash),
    createdAtMs:
      typeof fields?.created_at_ms === "string" || typeof fields?.created_at_ms === "number"
        ? fields.created_at_ms
        : null,
    walrusBlobId: parseWalrusField(fields?.walrus_blob_id),
  };
}
