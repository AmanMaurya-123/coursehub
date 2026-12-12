export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export type Level = (typeof LEVELS)[number];

export const levelStyles: Record<string, string> = {
  Beginner: "bg-brand-soft text-brand",
  Intermediate: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
  Advanced: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
};

export function splitTags(tagList: string) {
  return tagList
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function lessonCountLabel(count: number) {
  return `${count} ${count === 1 ? "lesson" : "lessons"}`;
}
