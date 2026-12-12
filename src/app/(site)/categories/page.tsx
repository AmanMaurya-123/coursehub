import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryCard } from "@/components/category-card";
import { CourseCard } from "@/components/course-card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Every topic in the CourseHub library, from web development to machine learning.",
};

export default async function CategoriesPage() {
  const [categories, popular] = await Promise.all([
    prisma.category.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { courses: { where: { published: true } } } } },
    }),
    prisma.course.findMany({
      where: { published: true, featured: true },
      take: 3,
      include: {
        category: true,
        lessons: { orderBy: { order: "asc" }, take: 1 },
        _count: { select: { lessons: true } },
      },
    }),
  ]);

  const totalCourses = categories.reduce((sum, item) => sum + item._count.courses, 0);

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="eyebrow">Explore</p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          {categories.length} ways to level up
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {totalCourses} courses grouped into clear topics. Each one is a sequence of free videos
          chosen to take you from curious to capable.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={{ ...category, count: category._count.courses }}
          />
        ))}
      </div>

      {popular.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Popular right now</p>
              <h2 className="section-title mt-2">Start with a favourite</h2>
            </div>
            <Link href="/courses" className="link-underline text-sm font-semibold text-brand">
              All courses <ArrowUpRight className="inline h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
