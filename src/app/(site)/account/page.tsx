import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, LogOut, Sparkles, Trophy } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { ContinueCard } from "@/components/continue-card";
import { requireUser } from "@/lib/auth";
import { getContinueCourses } from "@/lib/progress";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My learning",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ welcome?: string }>;

export default async function AccountPage({ searchParams }: { searchParams: SearchParams }) {
  const user = await requireUser("/account");
  const { welcome } = await searchParams;

  const courses = await getContinueCourses(user.id, 60);
  const active = courses.filter((course) => course.percent < 100);
  const finished = courses.filter((course) => course.percent >= 100);
  const lessonsDone = courses.reduce((total, course) => total + course.completedLessons, 0);

  const stats = [
    { label: "Lessons completed", value: lessonsDone, icon: CheckCircle2 },
    { label: "Courses in progress", value: active.length, icon: Clock3 },
    { label: "Courses finished", value: finished.length, icon: Trophy },
  ];

  return (
    <div className="container-x py-10 sm:py-14">
      {welcome === "1" && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-brand/25 bg-brand-soft p-4 text-sm text-ink">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p>
            <span className="font-semibold">Your account is ready.</span> Progress you mark on any
            course is now saved here and synced across devices.
          </p>
        </div>
      )}

      <section className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft font-display text-2xl text-brand">
            {user.name.slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="eyebrow">My learning</p>
            <h1 className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
              Hi, {user.name.split(" ")[0]}
            </h1>
            <p className="mt-1 truncate text-sm text-muted">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/courses" className="btn-brand btn-sm">
            Browse courses <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="btn-ghost btn-sm">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </form>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-line bg-surface p-5">
            <stat.icon className="h-4 w-4 text-brand" />
            <p className="mt-3 font-display text-3xl text-ink">{stat.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      {active.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Pick up where you left off</p>
              <h2 className="section-title mt-2">Continue learning</h2>
            </div>
            <Link href="/courses" className="link-underline text-sm font-semibold text-brand">
              Find another course
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {active.map((course) => (
              <ContinueCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}

      {finished.length > 0 && (
        <section className="mt-12">
          <div>
            <p className="eyebrow">Nice work</p>
            <h2 className="section-title mt-2">Completed courses</h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {finished.map((course) => (
              <ContinueCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}

      {courses.length === 0 && (
        <section className="mt-12 rounded-3xl border border-dashed border-line bg-surface-2/40 p-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
            <BookOpen className="h-6 w-6" />
          </span>
          <h2 className="mt-5 font-display text-2xl">Your learning journey starts here</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Open any course, press play, and mark your first lesson complete. It will show up here
            so you can continue from any device.
          </p>
          <Link href="/courses" className="btn-brand mt-6">
            Explore courses <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}
    </div>
  );
}
