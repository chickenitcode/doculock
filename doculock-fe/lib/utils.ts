export function shorten(value: string, left = 8, right = 6): string {
  if (value.length <= left + right + 3) return value;
  return `${value.slice(0, left)}...${value.slice(-right)}`;
}

export function formatTimestampMs(timestampMs: string | number | null | undefined): string {
  if (timestampMs === null || timestampMs === undefined) return "N/A";
  const numeric = typeof timestampMs === "string" ? Number(timestampMs) : timestampMs;
  if (!Number.isFinite(numeric) || numeric <= 0) return "N/A";
  return new Date(numeric).toLocaleString();
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "N/A";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(2)} ${units[index]}`;
}
