import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Star, Trash2 } from "lucide-react";
import { deleteCourse } from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/admin-notice";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { CourseForm } from "@/components/admin/course-form";
import { LessonsManager } from "@/components/admin/lessons-manager";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "Edit course · CourseHub Admin" } };

type SearchParams = Promise<{
  error?: string;
  saved?: string;
  created?: string;
  lessonAdded?: string;
  lessonSaved?: string;
  lessonDeleted?: string;
}>;

export default async function EditCoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: SearchParams;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const [course, categories] = await Promise.all([
    prisma.course.findUnique({
      where: { id },
      include: { lessons: { orderBy: { order: "asc" } } },
    }),
    prisma.category.findMany({
      orderBy: { order: "asc" },
      select: { id: true, name: true, emoji: true },
    }),
  ]);

  if (!course) notFound();

  const success = query.created
    ? "Course created. Now add its lessons below."
    : query.saved
      ? "Course details saved."
      : query.lessonAdded
        ? "Lesson added."
        : query.lessonSaved
          ? "Lesson updated."
          : query.lessonDeleted
            ? "Lesson deleted."
            : undefined;

  return (
    <>
      <div className="mb-6">
        <Link href="/admin/courses" className="text-xs font-medium text-muted hover:text-ink">
          ← All courses
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-3xl tracking-tight">{course.title}</h1>
              {course.featured && (
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              )}
              <span
                className={
                  course.published
                    ? "rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-semibold text-brand"
                    : "rounded-full bg-surface-2 px-2.5 py-0.5 text-[10px] font-semibold text-muted"
                }
              >
                {course.published ? "Live" : "Draft"}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              /courses/{course.slug} · {course.lessons.length} lessons
            </p>
          </div>

          <Link href={`/courses/${course.slug}`} target="_blank" className="btn-ghost btn-sm">
            View public page <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <AdminNotice error={query.error} success={success} />

      <CourseForm
        categories={categories}
        course={{
          id: course.id,
          title: course.title,
          slug: course.slug,
          subtitle: course.subtitle,
          description: course.description,
          level: course.level,
          instructor: course.instructor,
          duration: course.duration,
          tagList: course.tagList,
          featured: course.featured,
          published: course.published,
          categoryId: course.categoryId,
        }}
      />

      <LessonsManager
        courseId={course.id}
        lessons={course.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          youtubeId: lesson.youtubeId,
          duration: lesson.duration,
          description: lesson.description,
          order: lesson.order,
        }))}
      />

      <section className="mt-14 rounded-2xl border border-rose-500/25 bg-rose-500/[0.04] p-6">
        <h2 className="font-display text-lg text-rose-700 dark:text-rose-300">Danger zone</h2>
        <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted">
          Deleting this course also removes all of its lessons from the site. This cannot be
          undone.
        </p>
        <form action={deleteCourse} className="mt-4">
          <input type="hidden" name="id" value={course.id} />
          <ConfirmButton
            message={`Delete "${course.title}" and all of its lessons? This cannot be undone.`}
            className="btn inline-flex items-center gap-2 rounded-full border border-rose-500/40 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/10 dark:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete this course
          </ConfirmButton>
        </form>
      </section>
    </>
  );
}
