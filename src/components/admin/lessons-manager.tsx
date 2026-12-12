import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Plus,
  Trash2,
  Video,
} from "lucide-react";
import {
  addLesson,
  deleteLesson,
  moveLesson,
  updateLesson,
} from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { youtubeThumb, youtubeWatchUrl } from "@/lib/youtube";

type LessonData = {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  description: string;
  order: number;
};

export function LessonsManager({
  courseId,
  lessons,
}: {
  courseId: string;
  lessons: LessonData[];
}) {
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">
            Lessons <span className="text-muted">({lessons.length})</span>
          </h2>
          <p className="mt-1 text-xs text-muted">
            Paste any YouTube link — we extract the video ID for you.
          </p>
        </div>
      </div>

      {/* Add lesson */}
      <div className="card mt-5 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-line bg-surface-2/50 px-5 py-3">
          <Plus className="h-4 w-4 text-brand" />
          <h3 className="text-sm font-semibold">Add a lesson</h3>
        </div>

        <form action={addLesson} className="p-5">
          <input type="hidden" name="courseId" value={courseId} />
          <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr_120px]">
            <div>
              <label htmlFor="new-title" className="label">Lesson title *</label>
              <input
                id="new-title"
                name="title"
                required
                placeholder="e.g. React Tutorial for Beginners"
                className="input"
              />
            </div>
            <div>
              <label htmlFor="new-youtube" className="label">YouTube link or ID *</label>
              <input
                id="new-youtube"
                name="youtube"
                required
                placeholder="https://youtube.com/watch?v=…"
                className="input"
              />
            </div>
            <div>
              <label htmlFor="new-duration" className="label">Length</label>
              <input id="new-duration" name="duration" placeholder="2h 30m" className="input" />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="new-description" className="label">Description (optional)</label>
            <textarea
              id="new-description"
              name="description"
              rows={2}
              placeholder="What does this lesson cover?"
              className="input resize-y"
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button type="submit" className="btn-brand btn-sm">
              <Plus className="h-3.5 w-3.5" /> Add lesson
            </button>
          </div>
        </form>
      </div>

      {/* Existing lessons */}
      {lessons.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-surface/40 px-6 py-14 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-muted">
            <Video className="h-5 w-5" />
          </span>
          <p className="mt-4 font-display text-xl">No lessons yet</p>
          <p className="mt-1 text-sm text-muted">Add your first YouTube video above.</p>
        </div>
      ) : (
        <ol className="mt-5 space-y-3">
          {lessons.map((lesson, index) => (
            <li key={lesson.id} className="card overflow-hidden">
              <div className="flex flex-wrap items-center gap-4 p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-semibold text-muted">
                  {index + 1}
                </span>

                <a
                  href={youtubeWatchUrl(lesson.youtubeId)}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-2"
                >
                  <img
                    src={youtubeThumb(lesson.youtubeId)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </a>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{lesson.title}</p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                    {lesson.youtubeId}
                    {lesson.duration ? ` · ${lesson.duration}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <form action={moveLesson}>
                    <input type="hidden" name="id" value={lesson.id} />
                    <input type="hidden" name="courseId" value={courseId} />
                    <input type="hidden" name="direction" value="up" />
                    <button
                      type="submit"
                      disabled={index === 0}
                      title="Move up"
                      className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                  </form>
                  <form action={moveLesson}>
                    <input type="hidden" name="id" value={lesson.id} />
                    <input type="hidden" name="courseId" value={courseId} />
                    <input type="hidden" name="direction" value="down" />
                    <button
                      type="submit"
                      disabled={index === lessons.length - 1}
                      title="Move down"
                      className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </form>
                  <form action={deleteLesson}>
                    <input type="hidden" name="id" value={lesson.id} />
                    <input type="hidden" name="courseId" value={courseId} />
                    <ConfirmButton
                      message={`Delete the lesson "${lesson.title}"?`}
                      className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-rose-500/10 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </ConfirmButton>
                  </form>
                </div>
              </div>

              <details className="group border-t border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-xs font-medium text-muted transition hover:text-ink">
                  Edit lesson details
                  <ChevronDown className="h-3.5 w-3.5 transition group-open:rotate-180" />
                </summary>
                <form action={updateLesson} className="border-t border-line/70 p-4">
                  <input type="hidden" name="id" value={lesson.id} />
                  <input type="hidden" name="courseId" value={courseId} />
                  <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr_120px_90px]">
                    <div>
                      <label className="label">Title</label>
                      <input name="title" defaultValue={lesson.title} required className="input" />
                    </div>
                    <div>
                      <label className="label">YouTube link or ID</label>
                      <input
                        name="youtube"
                        defaultValue={lesson.youtubeId}
                        required
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Length</label>
                      <input name="duration" defaultValue={lesson.duration} className="input" />
                    </div>
                    <div>
                      <label className="label">Order</label>
                      <input
                        name="order"
                        type="number"
                        min={0}
                        defaultValue={lesson.order}
                        className="input"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="label">Description</label>
                    <textarea
                      name="description"
                      rows={2}
                      defaultValue={lesson.description}
                      className="input resize-y"
                    />
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button type="submit" className="btn-primary btn-sm">
                      Save lesson
                    </button>
                  </div>
                </form>
              </details>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
