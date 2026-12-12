import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { CourseCard } from "@/components/course-card";
import { CourseToolbar } from "@/components/course-toolbar";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All courses",
  description: "Browse every free video course in the library — filter by topic, level and format.",
};

type SearchParams = Promise<{
  q?: string;
  category?: string;
  level?: string;
  sort?: string;
}>;

export default async function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  const { q, category, level, sort } = await searchParams;

  const where: Prisma.CourseWhereInput = { published: true };
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { subtitle: { contains: q } },
      { description: { contains: q } },
      { tagList: { contains: q } },
      { instructor: { contains: q } },
    ];
  }
  if (category) where.category = { slug: category };
  if (level) where.level = level;

  const orderBy: Prisma.CourseOrderByWithRelationInput[] =
    sort === "az"
      ? [{ title: "asc" }]
      : sort === "newest"
        ? [{ createdAt: "desc" }]
        : sort === "lessons"
          ? [{ lessons: { _count: "desc" } }]
          : [{ featured: "desc" }, { createdAt: "asc" }];

  const [courses, categories] = await Promise.all([
    prisma.course.findMany({
      where,
      orderBy,
      include: {
        category: true,
        lessons: { orderBy: { order: "asc" }, take: 1 },
        _count: { select: { lessons: true } },
      },
    }),
    prisma.category.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { courses: { where: { published: true } } } } },
    }),
  ]);

  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="eyebrow">The library</p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          {activeCategory ? activeCategory.name : "All courses"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {activeCategory
            ? activeCategory.description
            : "Every track in the library, from first-line-of-code basics to advanced engineering. All videos are free and open on YouTube."}
        </p>
      </div>

      <div className="mt-8">
        <CourseToolbar
          categories={categories.map((item) => ({
            name: item.name,
            slug: item.slug,
            emoji: item.emoji,
            count: item._count.courses,
          }))}
        />
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted">
        <p>
          <span className="font-semibold text-ink">{courses.length}</span>{" "}
          {courses.length === 1 ? "course" : "courses"} found
          {q && (
            <>
              {" "}
              for “<span className="text-ink">{q}</span>”
            </>
          )}
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="mt-10 grid place-items-center rounded-3xl border border-dashed border-line bg-surface/50 px-6 py-24 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-2 text-muted">
            <SearchX className="h-6 w-6" />
          </span>
          <h2 className="mt-5 font-display text-2xl">Nothing matched that search</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Try a broader keyword, or clear the filters and browse everything.
          </p>
          <Link href="/courses" className="btn-primary mt-6">
            Reset filters
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
