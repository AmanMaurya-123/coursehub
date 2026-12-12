"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  ExternalLink,
  PlayCircle,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  mergeLessonProgress,
  recordLessonView,
  resetCourseProgress,
  setLessonCompleted,
} from "@/app/progress-actions";
import { cn } from "@/lib/utils";
import { youtubeWatchUrl } from "@/lib/youtube";

type Lesson = {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  description: string;
};

type CoursePlayerProps = {
  slug: string;
  courseId: string;
  lessons: Lesson[];
  isAuthenticated: boolean;
  initialCompleted?: string[];
  initialLessonId?: string | null;
};

export function CoursePlayer({
  slug,
  courseId,
  lessons,
  isAuthenticated,
  initialCompleted = [],
  initialLessonId,
}: CoursePlayerProps) {
  const initialIndex = Math.max(
    0,
    initialLessonId ? lessons.findIndex((lesson) => lesson.id === initialLessonId) : 0,
  );
  const [active, setActive] = useState(initialIndex);
  const [completed, setCompleted] = useState<string[]>(initialCompleted);

  const progressKey = `coursehub:progress:${slug}`;
  const lastKey = `coursehub:last:${slug}`;
  const mergedKey = `coursehub:merged:${slug}`;
  const lessonIdsKey = useMemo(() => lessons.map((lesson) => lesson.id).join("|"), [lessons]);

  // Guests keep progress in this browser. Signed-in learners load it from their
  // account and get their old local progress imported once.
  useEffect(() => {
    if (isAuthenticated) {
      try {
        const raw = JSON.parse(localStorage.getItem(progressKey) ?? "[]");
        const local = Array.isArray(raw)
          ? raw.filter((id): id is string => typeof id === "string")
          : [];
        const valid = local.filter((id) => lessons.some((lesson) => lesson.id === id));
        if (valid.length > 0 && localStorage.getItem(mergedKey) !== "1") {
          localStorage.setItem(mergedKey, "1");
          setCompleted((current) => Array.from(new Set([...current, ...valid])));
          void mergeLessonProgress(courseId, valid).catch(() => undefined);
        }
      } catch {
        /* ignore */
      }
      return;
    }

    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) ?? "[]");
      if (Array.isArray(saved)) setCompleted(saved.filter((id) => typeof id === "string"));
      const last = Number(localStorage.getItem(lastKey) ?? 0);
      if (Number.isInteger(last) && last >= 0 && last < lessons.length) setActive(last);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, courseId, progressKey, lastKey, mergedKey, lessonIdsKey]);

  function select(index: number) {
    const next = lessons[index];
    if (!next) return;
    setActive(index);
    try {
      localStorage.setItem(lastKey, String(index));
    } catch {
      /* ignore */
    }
    if (isAuthenticated) {
      void recordLessonView(next.id).catch(() => undefined);
    }
  }

  function toggleCompleted(lessonId: string) {
    const isDone = completed.includes(lessonId);
    const next = isDone
      ? completed.filter((id) => id !== lessonId)
      : [...completed, lessonId];

    setCompleted(next);
    try {
      localStorage.setItem(progressKey, JSON.stringify(next));
    } catch {
      /* ignore */
    }

    if (isAuthenticated) {
      void setLessonCompleted(lessonId, !isDone).catch(() => undefined);
    }
  }

  function resetProgress() {
    setCompleted([]);
    try {
      localStorage.setItem(progressKey, "[]");
    } catch {
      /* ignore */
    }
    if (isAuthenticated) {
      void resetCourseProgress(courseId).catch(() => undefined);
    }
  }

  const lesson = lessons[active];
  const completedCount = useMemo(
    () => lessons.filter((item) => completed.includes(item.id)).length,
    [lessons, completed],
  );
  const percent = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;
  const isDone = lesson ? completed.includes(lesson.id) : false;

  if (!lesson) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0">
        <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-card">
          <div className="relative aspect-video">
            <iframe
              key={lesson.id}
              src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`}
              title={lesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Lesson {active + 1} of {lessons.length}
            </p>
            <h2 className="mt-1 font-display text-2xl leading-snug text-balance">{lesson.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={cn(
              "btn shrink-0 px-4 py-2.5 text-sm",
              isDone
                ? "bg-brand text-white dark:text-[#07130b]"
                : "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
            )}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {isDone ? "Completed" : "Mark complete"}
          </button>
        </div>

        {lesson.description && (
          <p className="mt-3 text-sm leading-relaxed text-muted">{lesson.description}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => select(active - 1)}
            disabled={active === 0}
            className="btn-ghost btn-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Previous
          </button>
          <button
            type="button"
            onClick={() => select(active + 1)}
            disabled={active >= lessons.length - 1}
            className="btn-primary btn-sm"
          >
            Next lesson <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <a
            href={youtubeWatchUrl(lesson.youtubeId)}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            Watch on YouTube <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="border-b border-line p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Your progress
                </p>
                <p className="mt-1 font-display text-2xl">
                  {percent}%{" "}
                  <span className="font-sans text-xs font-medium text-muted">
                    · {completedCount}/{lessons.length} done
                  </span>
                </p>
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  title="Reset progress"
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full bg-brand transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-muted">
              {isAuthenticated ? (
                <>Progress synced to your account.</>
              ) : (
                <>
                  Progress saved in this browser.{" "}
                  <Link
                    href={`/login?next=${encodeURIComponent(`/courses/${slug}`)}`}
                    className="font-semibold text-brand hover:underline"
                  >
                    Sign in to sync it
                  </Link>
                  .
                </>
              )}
            </p>
          </div>

          <div className="flex items-center justify-between px-5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Course content
            </p>
            <span className="text-[11px] text-muted">{lessons.length} lessons</span>
          </div>

          <ol className="max-h-[26rem] overflow-y-auto px-2 pb-3">
            {lessons.map((item, index) => {
              const done = completed.includes(item.id);
              const current = index === active;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => select(index)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                      current ? "bg-brand-soft" : "hover:bg-surface-2",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] font-semibold",
                        done
                          ? "border-brand bg-brand text-white dark:text-[#07130b]"
                          : current
                            ? "border-brand text-brand"
                            : "border-line text-muted",
                      )}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-sm",
                          current ? "font-semibold text-ink" : "text-ink/80",
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 text-[11px] text-muted">
                        {current ? (
                          <span className="inline-flex items-center gap-1 text-brand">
                            <PlayCircle className="h-3 w-3" /> Now playing
                          </span>
                        ) : done ? (
                          "Completed"
                        ) : (
                          "Video lesson"
                        )}
                        {item.duration && <span>· {item.duration}</span>}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="border-t border-line p-4">
            <Link href="/courses" className="btn-ghost btn-sm w-full">
              Browse other courses
            </Link>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-surface-2/60 p-4">
          <p className="text-xs leading-relaxed text-muted">
            <span className="font-semibold text-ink">Tip:</span> watch at 1.25× speed, pause to
            type the code yourself, and finish each lesson with a tiny project.
          </p>
        </div>
      </aside>
    </div>
  );
}
