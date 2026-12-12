import Link from "next/link";
import { ArrowLeft, Save, Sparkles } from "lucide-react";
import { saveCourse } from "@/app/admin/actions";
import { LEVELS } from "@/lib/utils";

type CourseValues = {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  level: string;
  instructor: string;
  duration: string;
  tagList: string;
  featured: boolean;
  published: boolean;
  categoryId: string | null;
};

export function CourseForm({
  categories,
  course,
}: {
  categories: { id: string; name: string; emoji: string }[];
  course?: CourseValues;
}) {
  return (
    <form action={saveCourse}>
      {course && <input type="hidden" name="id" value={course.id} />}

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="font-display text-lg">Course basics</h2>
            <p className="mt-1 text-xs text-muted">
              This is what visitors see on the card and at the top of the course page.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="title" className="label">Title *</label>
                <input
                  id="title"
                  name="title"
                  required
                  defaultValue={course?.title}
                  placeholder="e.g. Modern React"
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="slug" className="label">URL slug</label>
                <input
                  id="slug"
                  name="slug"
                  defaultValue={course?.slug}
                  placeholder="auto-generated-from-title"
                  className="input font-mono text-xs"
                />
                <p className="mt-1.5 text-[11px] text-muted">
                  Leave blank to generate automatically. Changing this breaks old links.
                </p>
              </div>

              <div>
                <label htmlFor="subtitle" className="label">One-line summary</label>
                <input
                  id="subtitle"
                  name="subtitle"
                  defaultValue={course?.subtitle}
                  placeholder="Build interfaces out of small, reusable pieces."
                  maxLength={140}
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="description" className="label">Full description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={6}
                  defaultValue={course?.description}
                  placeholder="What does this course cover? Who is it for? What will someone be able to do afterwards?"
                  className="input resize-y"
                />
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-lg">Organisation</h2>
            <p className="mt-1 text-xs text-muted">
              Topic, difficulty and people behind the videos.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="categoryId" className="label">Category</label>
                <select
                  id="categoryId"
                  name="categoryId"
                  defaultValue={course?.categoryId ?? ""}
                  className="input"
                >
                  <option value="">Uncategorised</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.emoji} {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="level" className="label">Level</label>
                <select id="level" name="level" defaultValue={course?.level ?? "Beginner"} className="input">
                  {LEVELS.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="instructor" className="label">Instructor / channel</label>
                <input
                  id="instructor"
                  name="instructor"
                  defaultValue={course?.instructor}
                  placeholder="freeCodeCamp · Mosh"
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="duration" className="label">Duration label</label>
                <input
                  id="duration"
                  name="duration"
                  defaultValue={course?.duration}
                  placeholder="Optional — e.g. 12 hours"
                  className="input"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="tagList" className="label">Tags</label>
                <input
                  id="tagList"
                  name="tagList"
                  defaultValue={course?.tagList}
                  placeholder="React, Hooks, Components"
                  className="input"
                />
                <p className="mt-1.5 text-[11px] text-muted">
                  Comma separated. Tags appear as clickable chips on the course page.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:h-fit">
          <section className="card p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Publishing</h2>

            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 transition hover:bg-surface-2/60">
              <input
                type="checkbox"
                name="published"
                defaultChecked={course ? course.published : true}
                className="mt-0.5 h-4 w-4 accent-[rgb(var(--brand))]"
              />
              <span>
                <span className="block text-sm font-medium text-ink">Published</span>
                <span className="block text-[11px] text-muted">Visible on the public site.</span>
              </span>
            </label>

            <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 transition hover:bg-surface-2/60">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={course?.featured ?? false}
                className="mt-0.5 h-4 w-4 accent-amber-500"
              />
              <span>
                <span className="block text-sm font-medium text-ink">Featured</span>
                <span className="block text-[11px] text-muted">Highlighted on the homepage.</span>
              </span>
            </label>

            <button type="submit" className="btn-brand mt-5 w-full">
              <Save className="h-4 w-4" />
              {course ? "Save changes" : "Create course"}
            </button>

            <Link href="/admin/courses" className="btn-ghost btn-sm mt-2 w-full">
              <ArrowLeft className="h-3.5 w-3.5" /> Cancel
            </Link>
          </section>

          <section className="rounded-2xl border border-dashed border-line bg-surface-2/40 p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-brand" /> Next step
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              After saving, add YouTube videos as lessons. The first lesson becomes the course
              thumbnail automatically.
            </p>
          </section>

          {course && (
            <Link
              href={`/courses/${course.slug}`}
              target="_blank"
              className="btn-ghost btn-sm w-full"
            >
              Open public page ↗
            </Link>
          )}
        </aside>
      </div>
    </form>
  );
}
