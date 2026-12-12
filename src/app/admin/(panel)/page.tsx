import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Eye,
  FolderTree,
  Layers,
  Plus,
  Star,
  TrendingUp,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "Dashboard · CourseHub Admin" } };

export default async function AdminDashboardPage() {
  const [courseCount, publishedCount, lessonCount, categoryCount, courses, categories] =
    await Promise.all([
      prisma.course.count(),
      prisma.course.count({ where: { published: true } }),
      prisma.lesson.count(),
      prisma.category.count(),
      prisma.course.findMany({
        orderBy: { updatedAt: "desc" },
        take: 5,
        include: { category: true, _count: { select: { lessons: true } } },
      }),
      prisma.category.findMany({
        orderBy: { order: "asc" },
        include: { _count: { select: { courses: true } } },
      }),
    ]);

  const maxCategoryCount = Math.max(1, ...categories.map((item) => item._count.courses));

  const stats = [
    {
      label: "Total courses",
      value: courseCount,
      hint: `${publishedCount} published`,
      icon: BookOpen,
    },
    { label: "Video lessons", value: lessonCount, hint: "Across all courses", icon: Layers },
    {
      label: "Categories",
      value: categoryCount,
      hint: "Topics on the site",
      icon: FolderTree,
    },
    {
      label: "Hidden courses",
      value: courseCount - publishedCount,
      hint: "Only visible in admin",
      icon: Eye,
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="A quick look at the library, and shortcuts to keep it growing."
        action={{ href: "/admin/courses/new", label: "New course", icon: Plus }}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">{stat.label}</p>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-muted">
                <stat.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-display text-3xl">{stat.value}</p>
            <p className="mt-1 text-[11px] text-muted">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-display text-lg">Recently updated</h2>
            <Link href="/admin/courses" className="text-xs font-semibold text-brand hover:underline">
              View all
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-muted">Nothing here yet.</p>
              <Link href="/admin/courses/new" className="btn-brand btn-sm mt-4">
                <Plus className="h-3.5 w-3.5" /> Create your first course
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {courses.map((course) => (
                <li key={course.id}>
                  <Link
                    href={`/admin/courses/${course.id}`}
                    className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-surface-2/60"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-ink">{course.title}</span>
                        {course.featured && <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-muted">
                        {course.category?.name ?? "Uncategorised"} · {course._count.lessons} lessons
                      </span>
                    </span>
                    <span
                      className={
                        course.published
                          ? "rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand"
                          : "rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold text-muted"
                      }
                    >
                      {course.published ? "Live" : "Draft"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg">Library by topic</h2>
            <TrendingUp className="h-4 w-4 text-muted" />
          </div>
          <ul className="mt-5 space-y-3.5">
            {categories.map((category) => (
              <li key={category.id}>
                <div className="flex items-center justify-between text-xs">
                  <span className="truncate text-ink">
                    <span className="mr-1.5">{category.emoji}</span>
                    {category.name}
                  </span>
                  <span className="text-muted">{category._count.courses}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${(category._count.courses / maxCategoryCount) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            href: "/admin/courses/new",
            title: "Add a course",
            text: "Group a set of YouTube videos into a learning path.",
            icon: Plus,
          },
          {
            href: "/admin/categories",
            title: "Organise topics",
            text: "Create or rename the categories shown on the site.",
            icon: FolderTree,
          },
          {
            href: "/",
            title: "See it live",
            text: "Open the public site in a new tab and check the result.",
            icon: ArrowUpRight,
          },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target={item.href === "/" ? "_blank" : undefined}
            className="card group p-5 transition hover:border-brand/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-brand">
              <item.icon className="h-4 w-4" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
