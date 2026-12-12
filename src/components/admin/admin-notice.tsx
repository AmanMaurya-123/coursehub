import { AlertCircle, CheckCircle2 } from "lucide-react";

export function AdminNotice({
  error,
  success,
}: {
  error?: string;
  success?: string;
}) {
  if (!error && !success) return null;

  return (
    <div
      className={
        error
          ? "mb-6 flex items-start gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
          : "mb-6 flex items-start gap-2 rounded-xl border border-brand/25 bg-brand-soft p-3.5 text-sm text-brand"
      }
    >
      {error ? (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      <span>{error ?? success}</span>
    </div>
  );
}
