import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string; icon?: LucideIcon } | { label: string; icon?: LucideIcon };
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl tracking-tight">{title}</h1>
        {description && <p className="mt-1.5 max-w-xl text-sm text-muted">{description}</p>}
      </div>
      {action && "href" in action && (
        <Link href={action.href} className="btn-brand btn-sm">
          {action.icon && <action.icon className="h-3.5 w-3.5" />}
          {action.label}
        </Link>
      )}
    </div>
  );
}
