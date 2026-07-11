type StatusMessageProps = {
  variant?: "info" | "success" | "error";
  text: string;
};

const styles = {
  info: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300",
  success:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  error: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300",
};

export function StatusMessage({ variant = "info", text }: StatusMessageProps) {
  return (
    <p className={`rounded-md border px-3 py-2 text-sm ${styles[variant]}`}>
      <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-current align-middle" />{" "}
      {text}
    </p>
  );
}
