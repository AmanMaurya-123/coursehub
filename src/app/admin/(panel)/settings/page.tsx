import { KeyRound, ShieldCheck, UserRound } from "lucide-react";
import { changePassword, updateAccount } from "@/app/admin/actions";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminNotice } from "@/components/admin/admin-notice";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "Settings · CourseHub Admin" } };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; accountSaved?: string; passwordSaved?: string }>;
}) {
  const query = await searchParams;
  const admin = await requireAdmin();

  const success = query.accountSaved
    ? "Account details updated."
    : query.passwordSaved
      ? "Password changed. Use the new one next time you sign in."
      : undefined;

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Your account details and sign-in credentials for this admin panel."
      />

      <AdminNotice error={query.error} success={success} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
              <UserRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-lg">Account</h2>
              <p className="text-[11px] text-muted">How your name appears in the panel.</p>
            </div>
          </div>

          <form action={updateAccount} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="label">Display name</label>
              <input id="name" name="name" defaultValue={admin.name} required className="input" />
            </div>
            <div>
              <label htmlFor="email" className="label">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                defaultValue={admin.email}
                required
                className="input"
              />
            </div>
            <button type="submit" className="btn-brand btn-sm">Save account</button>
          </form>
        </section>

        <section className="card p-6">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-lg">Password</h2>
              <p className="text-[11px] text-muted">At least 8 characters, please.</p>
            </div>
          </div>

          <form action={changePassword} className="mt-6 space-y-4">
            <div>
              <label htmlFor="current" className="label">Current password</label>
              <input
                id="current"
                name="current"
                type="password"
                required
                autoComplete="current-password"
                className="input"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="next" className="label">New password</label>
                <input
                  id="next"
                  name="next"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="confirm" className="label">Confirm</label>
                <input
                  id="confirm"
                  name="confirm"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="input"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary btn-sm">Change password</button>
          </form>
        </section>

        <section className="card p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-muted">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <h2 className="font-display text-lg">Before you go live</h2>
          </div>
          <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <li className="rounded-xl bg-surface-2/60 p-4">
              <span className="font-medium text-ink">1. Change the admin password</span>
              <p className="mt-1 text-xs">The seeded password came from <code>.env</code> and should not stay in production.</p>
            </li>
            <li className="rounded-xl bg-surface-2/60 p-4">
              <span className="font-medium text-ink">2. Set a strong AUTH_SECRET</span>
              <p className="mt-1 text-xs">Generate one with <code>crypto.randomBytes(32)</code> and update your host&apos;s environment.</p>
            </li>
            <li className="rounded-xl bg-surface-2/60 p-4">
              <span className="font-medium text-ink">3. Move to a hosted database</span>
              <p className="mt-1 text-xs">SQLite is perfect for local use. For production, point Prisma at PostgreSQL.</p>
            </li>
            <li className="rounded-xl bg-surface-2/60 p-4">
              <span className="font-medium text-ink">4. Back up the content</span>
              <p className="mt-1 text-xs">Copy <code>prisma/dev.db</code> or use your database provider&apos;s backups.</p>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
