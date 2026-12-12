import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { getCurrentAccount, safeNextPath } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ next?: string }>;

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const { next } = await searchParams;
  const safeNext = safeNextPath(next);

  const account = await getCurrentAccount();
  if (account) {
    redirect(
      account.role === "admin"
        ? "/admin"
        : safeNext && !safeNext.startsWith("/admin")
          ? safeNext
          : "/account",
    );
  }

  return (
    <>
      <h1 className="mt-10 font-display text-3xl tracking-tight">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to sync your progress and continue your courses. Admins use this same form to
        open the dashboard.
      </p>

      <div className="mt-8">
        <LoginForm next={safeNext ?? undefined} />
      </div>

      <p className="mt-8 rounded-xl border border-line bg-surface-2/60 p-3 text-xs leading-relaxed text-muted">
        <span className="font-semibold text-ink">Admin?</span> Sign in with your admin email and
        password and you will be taken straight to the admin dashboard.
      </p>
    </>
  );
}
