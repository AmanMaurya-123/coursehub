import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Compass,
  Layers,
  PlayCircle,
  Sparkles,
  TrendingUp,
  Youtube,
} from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { CategoryCard } from "@/components/category-card";
import { ContinueCard } from "@/components/continue-card";
import { getCurrentAccount } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getContinueCourses } from "@/lib/progress";
import { youtubeThumb } from "@/lib/youtube";

export const dynamic = "force-dynamic";

const sources = [
  "freeCodeCamp",
  "Traversy Media",
  "Programming with Mosh",
  "Fireship",
  "TechWorld with Nana",
  "Net Ninja",
  "Academind",
  "3Blue1Brown",
];

export default async function HomePage() {
  const [featured, categories, courseCount, lessonCount, account] = await Promise.all([
    prisma.course.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      take: 6,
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
    prisma.course.count({ where: { published: true } }),
    prisma.lesson.count(),
    getCurrentAccount(),
  ]);

  const continueCourses =
    account?.role === "user" ? await getContinueCourses(account.id, 4) : [];
  const firstName = account?.role === "user" ? account.name.split(" ")[0] : "";

  const hero = featured[0];
  const heroCover = hero?.lessons[0]?.youtubeId;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute -right-24 top-24 h-[22rem] w-[22rem] rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(var(--muted)/0.14)_1px,transparent_0)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        </div>

        <div className="container-x grid items-center gap-14 pb-16 pt-14 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <span className="pill border-brand/25 bg-brand-soft text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              {courseCount} curated courses · always free
            </span>

            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.03] tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]">
              Learn anything.
              <br />
              <span className="italic text-brand">Build everything.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg text-pretty">
              The best free courses on YouTube, organised into clear learning paths. Pick a
              topic, press play, and track your way to the finish line — a free account keeps your
              progress in sync.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/courses" className="btn-brand px-6 py-3">
                Explore all courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/categories" className="btn-ghost px-6 py-3">
                <Compass className="h-4 w-4" /> Browse by topic
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
              {[
                { value: `${courseCount}+`, label: "Courses" },
                { value: `${lessonCount}+`, label: "Video lessons" },
                { value: `${categories.length}`, label: "Topics" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl text-ink sm:text-3xl">{stat.value}</dd>
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-muted">{stat.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms] lg:max-w-none">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand/10 via-transparent to-accent/10 blur-2xl" />

            {hero && (
              <Link
                href={`/courses/${hero.slug}`}
                className="group relative block rotate-[-1.5deg] overflow-hidden rounded-3xl border border-line bg-surface shadow-lift transition duration-500 hover:rotate-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {heroCover && (
                    <img
                      src={youtubeThumb(heroCover, "max")}
                      alt=""
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-4 top-4 pill border-white/20 bg-white/15 text-white backdrop-blur">
                    <TrendingUp className="h-3.5 w-3.5" /> Featured this week
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                      {hero.category?.name}
                    </p>
                    <h2 className="mt-1 font-display text-2xl text-white">{hero.title}</h2>
                    <div className="mt-3 flex items-center gap-3 text-xs text-white/80">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur">
                        <PlayCircle className="h-3.5 w-3.5" />{" "}
                        {hero._count.lessons === 1 ? "1 lesson" : `${hero._count.lessons} lessons`}
                      </span>
                      <span>{hero.level}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            <div className="absolute -bottom-7 -left-4 w-56 animate-float rounded-2xl border border-line bg-surface p-4 shadow-lift sm:-left-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-soft text-brand">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                Why people stay
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[11px] text-muted">
                {["100% free videos", "Optional free account", "Progress synced everywhere"].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0 text-brand" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="absolute -right-3 -top-5 hidden animate-float rounded-2xl border border-line bg-surface px-4 py-3 shadow-card [animation-delay:1.5s] sm:block">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Youtube className="h-4 w-4 text-red-500" /> 100% free videos
              </div>
            </div>
          </div>
        </div>

        {/* Source marquee */}
        <div className="border-y border-line bg-surface/60 py-4">
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
              {[...sources, ...sources].map((source, index) => (
                <span
                  key={`${source}-${index}`}
                  className="whitespace-nowrap font-display text-sm text-muted/80"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Continue learning */}
      {continueCourses.length > 0 && (
        <section className="container-x mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Welcome back{firstName ? `, ${firstName}` : ""}</p>
              <h2 className="section-title mt-2">Continue learning</h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                Your progress is saved to your account — open a card to jump straight back in.
              </p>
            </div>
            <Link href="/account" className="btn-ghost btn-sm">
              My learning <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {continueCourses.map((course) => (
              <ContinueCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="container-x mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Find your path</p>
            <h2 className="section-title mt-2">Browse by topic</h2>
          </div>
          <Link href="/categories" className="link-underline text-sm font-semibold text-brand">
            All categories
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((category) => (
            <CategoryCard
              key={category.id}
              category={{ ...category, count: category._count.courses }}
            />
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="container-x mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="section-title mt-2">Featured courses</h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Hand-picked tracks that take you from the first line of code to something you can
              actually ship.
            </p>
          </div>
          <Link href="/courses" className="btn-ghost btn-sm">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container-x mt-24">
        <div className="rounded-3xl border border-line bg-surface p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-2">Less searching. More learning.</h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Pick a path",
                text: "Every course groups related videos into a sensible order, so you never wonder what to watch next.",
              },
              {
                icon: PlayCircle,
                title: "Press play",
                text: "Lessons play straight from YouTube. No paywall, no signup, no downloading anything.",
              },
              {
                icon: Layers,
                title: "Track your progress",
                text: "Mark lessons complete as you go. Sign in once and your progress follows you across every device.",
              },
            ].map((step, index) => (
              <div key={step.title} className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <step.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-muted">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bg/60">
              Ready when you are
            </p>
            <h2 className="mt-3 font-display text-3xl text-bg sm:text-4xl">
              Your next skill is one click away.
            </h2>
            <p className="mt-3 text-sm text-bg/70">
              {courseCount} courses, {lessonCount} lessons, zero excuses.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/courses" className="btn bg-bg px-6 py-3 text-ink hover:opacity-90">
                Find a course <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses?level=Beginner"
                className="btn border border-bg/25 px-6 py-3 text-bg hover:bg-bg/10"
              >
                I'm a complete beginner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
