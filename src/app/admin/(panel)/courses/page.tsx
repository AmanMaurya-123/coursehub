import Link from "next/link";
import {
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  StarOff,
  Trash2,
} from "lucide-react";
import type { Prisma } from "@prisma/client";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminNotice } from "@/components/admin/admin-notice";
import { ConfirmButton } from "@/components/admin/confirm-button";
import {
  deleteCourse,
  toggleCourseFeatured,
  toggleCoursePublished,
} from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { levelStyles } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "Courses · CourseHub Admin" } };

const tabs = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "draft", label: "Drafts" },
  { key: "featured", label: "Featured" },
];

export default async function AdminCoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; error?: string }>;
}) {
  const { q, status = "all", error } = await searchParams;

  const where: Prisma.CourseWhereInput = {};
  if (q) {
    where.OR = [{ title: { contains: q } }, { instructor: { contains: q } }];
  }
  if (status === "live") where.published = true;
  if (status === "draft") where.published = false;
  if (status === "featured") where.featured = true;

  const [courses, counts] = await Promise.all([
    prisma.course.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
      include: { category: true, _count: { select: { lessons: true } } },
    }),
    prisma.course.groupBy({ by: ["published"], _count: true }),
  ]);

  const live = counts.find((item) => item.published)?._count ?? 0;
  const total = counts.reduce((sum, item) => sum + item._count, 0);

  return (
    <>
      <AdminPageHeader
        title="Courses"
        description={`${total} courses in the library, ${live} currently live on the site.`}
        action={{ href: "/admin/courses/new", label: "New course", icon: Plus }}
      />

      <AdminNotice error={error} />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={`/admin/courses${tab.key === "all" ? "" : `?status=${tab.key}`}`}
            className={
              status === tab.key
                ? "rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bg"
                : "rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted hover:text-ink"
            }
          >
            {tab.label}
          </Link>
        ))}

        <form action="/admin/courses" className="relative ml-auto w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search courses…"
            className="h-9 w-full rounded-full border border-line bg-surface pl-9 pr-3 text-xs outline-none focus:border-brand"
          />
          {status !== "all" && <input type="hidden" name="status" value={status} />}
        </form>
      </div>

      <div className="card overflow-hidden">
        {courses.length === 0 ? (
          <div className="p-14 text-center">
            <p className="font-display text-xl">No courses found</p>
            <p className="mt-1 text-sm text-muted">Try a different filter, or create a new course.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-line bg-surface-2/50 text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Course</th>
                  <th className="px-3 py-3 font-medium">Topic</th>
                  <th className="px-3 py-3 font-medium">Level</th>
                  <th className="px-3 py-3 font-medium">Lessons</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {courses.map((course) => (
                  <tr key={course.id} className="group transition hover:bg-surface-2/40">
                    <td className="max-w-[300px] px-5 py-3">
                      <Link href={`/admin/courses/${course.id}`} className="block">
                        <span className="flex items-center gap-1.5 font-medium text-ink group-hover:text-brand">
                          <span className="truncate">{course.title}</span>
                          {course.featured && (
                            <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                          )}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-muted">
                          /{course.slug}
                        </span>
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-xs text-muted">
                      {course.category ? `${course.category.emoji} ${course.category.name}` : "—"}
                    </td>
                    <td className="px-3 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${levelStyles[course.level] ?? ""}`}>
                        {course.level}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs text-muted">{course._count.lessons}</td>
                    <td className="px-3 py-3">
                      <span
                        className={
                          course.published
                            ? "inline-flex items-center gap-1.5 text-[11px] font-medium text-brand"
                            : "inline-flex items-center gap-1.5 text-[11px] font-medium text-muted"
                        }
                      >
                        <span
                          className={
                            course.published
                              ? "h-1.5 w-1.5 rounded-full bg-brand"
                              : "h-1.5 w-1.5 rounded-full bg-muted/50"
                          }
                        />
                        {course.published ? "Live" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <form action={toggleCoursePublished}>
                          <input type="hidden" name="id" value={course.id} />
                          <button
                            type="submit"
                            title={course.published ? "Unpublish" : "Publish"}
                            className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
                          >
                            {course.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                          </button>
                        </form>
                        <form action={toggleCourseFeatured}>
                          <input type="hidden" name="id" value={course.id} />
                          <button
                            type="submit"
                            title={course.featured ? "Remove from featured" : "Mark as featured"}
                            className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
                          >
                            {course.featured ? <StarOff className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                          </button>
                        </form>
                        <Link
                          href={`/admin/courses/${course.id}`}
                          title="Edit course"
                          className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <form action={deleteCourse}>
                          <input type="hidden" name="id" value={course.id} />
                          <ConfirmButton
                            message={`Delete "${course.title}" and all of its lessons? This cannot be undone.`}
                            className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-rose-500/10 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </ConfirmButton>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
