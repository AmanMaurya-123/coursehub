import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, GraduationCap, Layers, PlayCircle, Tag, Youtube } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { CoursePlayer } from "@/components/course-player";
import { getCurrentAccount } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getCourseProgress } from "@/lib/progress";
import { levelStyles, splitTags } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ lesson?: string }>;

async function getCourse(slug: string) {
  return prisma.course.findFirst({
    where: { slug, published: true },
    include: {
      category: true,
      lessons: { orderBy: { order: "asc" } },
    },
  });
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) return { title: "Course not found" };
  return {
    title: course.title,
    description: course.subtitle || course.description.slice(0, 150),
    openGraph: {
      title: course.title,
      description: course.subtitle,
    },
  };
}

export default async function CourseDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const { lesson: requestedLesson } = await searchParams;
  const course = await getCourse(slug);
  if (!course) notFound();

  const related = await prisma.course.findMany({
    where: {
      published: true,
      slug: { not: course.slug },
      categoryId: course.categoryId ?? undefined,
    },
    orderBy: { featured: "desc" },
    take: 3,
    include: {
      category: true,
      lessons: { orderBy: { order: "asc" }, take: 1 },
      _count: { select: { lessons: true } },
    },
  });

  const account = await getCurrentAccount();
  const learnerProgress =
    account?.role === "user" ? await getCourseProgress(account.id, course.id) : null;

  const requestedLessonId =
    requestedLesson && course.lessons.some((lesson) => lesson.id === requestedLesson)
      ? requestedLesson
      : null;
  const initialLessonId = requestedLessonId ?? learnerProgress?.lastLessonId ?? null;

  const tags = splitTags(course.tagList);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: { "@type": "Organization", name: "CourseHub" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${course.lessons.length * 30}M`,
    },
  };

  return (
    <div className="container-x py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/courses" className="hover:text-ink">Courses</Link>
        {course.category && (
          <>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/courses?category=${course.category.slug}`} className="hover:text-ink">
              {course.category.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-ink/70">{course.title}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${levelStyles[course.level] ?? "bg-surface-2 text-muted"}`}>
            {course.level}
          </span>
          <span className="pill">
            <PlayCircle className="h-3.5 w-3.5" />
            {course.lessons.length} {course.lessons.length === 1 ? "lesson" : "lessons"}
          </span>
          <span className="pill">
            <Youtube className="h-3.5 w-3.5 text-red-500" /> Free on YouTube
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl">
          {course.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{course.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4" /> {course.instructor || "Curated by CourseHub"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-4 w-4" /> {course.category?.name ?? "General"}
          </span>
        </div>
      </header>

      <div className="mt-8">
        <CoursePlayer
          slug={course.slug}
          courseId={course.id}
          isAuthenticated={Boolean(learnerProgress)}
          initialCompleted={learnerProgress?.completedLessonIds ?? []}
          initialLessonId={initialLessonId}
          lessons={course.lessons.map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            youtubeId: lesson.youtubeId,
            duration: lesson.duration,
            description: lesson.description,
          }))}
        />
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <h2 className="font-display text-2xl">About this course</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
            {course.description}
          </p>

          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Tag className="h-4 w-4 text-muted" />
              {tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/courses?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted transition hover:border-brand/40 hover:text-ink"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card h-fit p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Course details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              ["Level", course.level],
              ["Category", course.category?.name ?? "General"],
              ["Instructor", course.instructor || "Various creators"],
              ["Lessons", `${course.lessons.length} videos`],
              ["Price", "Free"],
              ["Access", "Free · optional account"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 border-b border-line/70 pb-3 last:border-0 last:pb-0">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep going</p>
              <h2 className="section-title mt-2">More like this</h2>
            </div>
            <Link
              href={`/courses?category=${course.category?.slug ?? ""}`}
              className="link-underline text-sm font-semibold text-brand"
            >
              View category
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CourseCard key={item.id} course={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
