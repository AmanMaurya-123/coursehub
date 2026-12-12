import Link from "next/link";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import type { ContinueCourse } from "@/lib/progress";
import { youtubeThumb } from "@/lib/youtube";

export function ContinueCard({ course }: { course: ContinueCourse }) {
  const finished = course.percent >= 100;

  return (
    <Link
      href={`/courses/${course.slug}?lesson=${encodeURIComponent(course.lastLessonId)}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-video overflow-hidden bg-surface-2">
        {course.cover ? (
          <img
            src={youtubeThumb(course.cover)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-brand/25 to-accent/20 font-display text-4xl text-brand">
            {course.title.slice(0, 1)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur">
          {finished ? "Completed" : `${course.percent}% done`}
        </span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {finished ? <CheckCircle2 className="h-3.5 w-3.5" /> : <PlayCircle className="h-3.5 w-3.5" />}
          {finished ? "Review course" : "Continue"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {course.category && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            {course.category}
          </p>
        )}
        <h3 className="mt-1.5 font-display text-lg leading-snug text-ink">{course.title}</h3>
        <p className="mt-1.5 line-clamp-1 text-sm text-muted">
          <span className="text-ink/70">Up next:</span> {course.lastLessonTitle}
        </p>

        <div className="mt-auto pt-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${course.percent}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
            <span>
              {course.completedLessons}/{course.totalLessons} lessons
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-brand">
              {finished ? "Review" : "Continue"} <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
