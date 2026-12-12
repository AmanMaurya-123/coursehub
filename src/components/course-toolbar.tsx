"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type CategoryOption = { name: string; slug: string; emoji: string; count: number };

export function CourseToolbar({ categories }: { categories: CategoryOption[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  const activeCategory = params.get("category") ?? "";
  const activeLevel = params.get("level") ?? "";
  const activeSort = params.get("sort") ?? "featured";
  const hasFilters = Boolean(params.get("q") || activeCategory || activeLevel);

  function apply(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value && !(key === "sort" && value === "featured")) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.push(qs ? `/courses?${qs}` : "/courses", { scroll: false });
  }

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    apply("q", query.trim());
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <form onSubmit={submitSearch} className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, topic or instructor…"
            aria-label="Search courses"
            className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-24 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
          <button type="submit" className="btn btn-primary btn-sm absolute right-1.5 top-1.5 h-9">
            Search
          </button>
        </form>

        <div className="flex gap-3">
          <label className="relative">
            <span className="sr-only">Filter by level</span>
            <select
              value={activeLevel}
              onChange={(event) => apply("level", event.target.value)}
              className="h-12 appearance-none rounded-2xl border border-line bg-surface pl-10 pr-9 text-sm outline-none focus:border-brand"
            >
              <option value="">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </label>

          <label className="relative">
            <span className="sr-only">Sort courses</span>
            <select
              value={activeSort}
              onChange={(event) => apply("sort", event.target.value)}
              className="h-12 appearance-none rounded-2xl border border-line bg-surface pl-4 pr-9 text-sm outline-none focus:border-brand"
            >
              <option value="featured">Featured first</option>
              <option value="newest">Newest</option>
              <option value="az">A → Z</option>
              <option value="lessons">Most lessons</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => apply("category", "")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
            activeCategory === ""
              ? "border-ink bg-ink text-bg"
              : "border-line bg-surface text-muted hover:text-ink",
          )}
        >
          All topics
        </button>
        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => apply("category", category.slug)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
              activeCategory === category.slug
                ? "border-ink bg-ink text-bg"
                : "border-line bg-surface text-muted hover:border-brand/40 hover:text-ink",
            )}
          >
            <span className="mr-1">{category.emoji}</span>
            {category.name}
            <span className="ml-1.5 opacity-60">{category.count}</span>
          </button>
        ))}
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push("/courses")}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
          >
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
