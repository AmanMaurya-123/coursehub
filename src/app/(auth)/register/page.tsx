import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth/register-form";
import { getCurrentAccount, safeNextPath } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Create your account",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ next?: string }>;

export default async function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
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
      <h1 className="mt-10 font-display text-3xl tracking-tight">Create your account</h1>
      <p className="mt-2 text-sm text-muted">
        Save your progress, sync it across devices, and pick up any course exactly where you left
        off.
      </p>

      <div className="mt-8">
        <RegisterForm next={safeNext ?? undefined} />
      </div>

      <p className="mt-8 text-[11px] leading-relaxed text-muted">
        By creating an account you agree to keep your login details private. We only store your
        name, email, hashed password and learning progress.
      </p>
    </>
  );
}
