import Link from "next/link";
import { Play } from "lucide-react";
import { cn, levelStyles, lessonCountLabel } from "@/lib/utils";
import { youtubeThumb } from "@/lib/youtube";

type CourseCardData = {
  slug: string;
  title: string;
  subtitle: string;
  level: string;
  instructor: string;
  category: { name: string } | null;
  lessons: { youtubeId: string }[];
  _count?: { lessons: number };
};

export function CourseCard({ course, className }: { course: CourseCardData; className?: string }) {
  const cover = course.lessons[0]?.youtubeId;
  const lessonCount = course._count?.lessons ?? course.lessons.length;

  return (
    <Link
      href={`/courses/${course.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-surface-2">
        {cover ? (
          <img
            src={youtubeThumb(cover)}
            alt=""
            loading="lazy"
            className="h-full w-full scale-[1.02] object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-brand/25 to-accent/20 font-display text-4xl text-brand">
            {course.title.slice(0, 1)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur",
            levelStyles[course.level] ?? "bg-white/90 text-ink",
          )}
        >
          {course.level}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {lessonCountLabel(lessonCount)}
        </span>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 place-items-center rounded-full bg-white/95 text-ink opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {course.category && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            {course.category.name}
          </p>
        )}
        <h3 className="mt-1.5 font-display text-lg leading-snug text-ink">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{course.subtitle}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-muted">
          <span className="truncate">{course.instructor}</span>
          <span className="shrink-0 text-brand">Start →</span>
        </div>
      </div>
    </Link>
  );
}
