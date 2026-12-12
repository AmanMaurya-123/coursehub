import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CategoryCard({
  category,
}: {
  category: { name: string; slug: string; emoji: string; description: string; count?: number };
}) {
  return (
    <Link
      href={`/courses?category=${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-card"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-xl transition group-hover:bg-brand-soft">
          {category.emoji}
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
      </div>
      <h3 className="mt-4 font-display text-lg text-ink">{category.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{category.description}</p>
      {typeof category.count === "number" && (
        <p className="mt-4 text-xs font-medium text-brand">
          {category.count} {category.count === 1 ? "course" : "courses"}
        </p>
      )}
    </Link>
  );
}
