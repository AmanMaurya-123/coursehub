import Link from "next/link";
import { BookOpen, CheckCircle2, Sparkles } from "lucide-react";

const perks = [
  "Pick up exactly where you left off",
  "Progress synced across all your devices",
  "Keep every course you start in one place",
  "Always free — no credit card, ever",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-bg">
              <BookOpen className="h-[18px] w-[18px]" />
            </span>
            <span className="font-display text-xl font-semibold">CourseHub</span>
          </Link>

          {children}

          <Link href="/" className="mt-8 inline-block text-xs text-muted hover:text-ink">
            ← Back to the website
          </Link>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="relative flex h-full flex-col justify-between p-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-bg/20 px-3 py-1 text-xs font-medium text-bg/80">
            <Sparkles className="h-3.5 w-3.5" /> Learn at your own pace
          </span>

          <div>
            <blockquote className="font-display text-4xl leading-tight text-bg">
              “Small steps,
              <span className="italic text-brand"> every day</span>.”
            </blockquote>
            <ul className="mt-8 space-y-3">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm text-bg/70">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-bg/40">
            The videos stay free on YouTube. Your account only stores your progress.
          </p>
        </div>
      </div>
    </div>
  );
}
