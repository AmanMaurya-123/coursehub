"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { logoutAction } from "@/app/admin/actions";
import { ThemeToggle } from "@/components/theme-toggle";
import type { CurrentAccount } from "@/lib/auth";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/categories", label: "Categories" },
];

export function SiteHeader({ account }: { account: CurrentAccount | null }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    router.push(query.trim() ? `/courses?q=${encodeURIComponent(query.trim())}` : "/courses");
    setOpen(false);
  }

  const firstName = account?.name.split(" ")[0] ?? "";
  const accountHref = account?.role === "admin" ? "/admin" : "/account";

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-bg transition group-hover:rotate-6">
            <BookOpen className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">CourseHub</span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition",
                  active ? "bg-surface-2 text-ink" : "text-muted hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <form onSubmit={submit} className="relative ml-auto hidden w-full max-w-xs lg:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses…"
            aria-label="Search courses"
            className="h-9 w-full rounded-full border border-line bg-surface pl-9 pr-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </form>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />

          {account ? (
            <>
              {account.role === "admin" && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:text-ink md:inline-flex"
                >
                  <LayoutDashboard className="h-4 w-4" /> Admin
                </Link>
              )}
              <Link
                href={accountHref}
                className="hidden items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 transition hover:border-brand/40 sm:inline-flex"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {account.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[7rem] truncate text-sm font-medium text-ink">
                  {firstName}
                </span>
              </Link>
              <form action={logoutAction} className="hidden sm:block">
                <button
                  type="submit"
                  title="Sign out"
                  aria-label="Sign out"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition hover:text-ink"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:text-ink sm:inline-flex"
              >
                <LogIn className="h-4 w-4" /> Log in
              </Link>
              <Link href="/register" className="btn-brand btn-sm hidden sm:inline-flex">
                Sign up free
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <div className="container-x space-y-1 py-4">
            <form onSubmit={submit} className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search courses…"
                aria-label="Search courses"
                className="h-10 w-full rounded-full border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-brand"
              />
            </form>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface-2"
              >
                {link.label}
              </Link>
            ))}

            <div className="!mt-4 border-t border-line pt-3">
              {account ? (
                <>
                  <Link
                    href={accountHref}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface-2"
                  >
                    <UserRound className="h-4 w-4" />
                    {account.role === "admin" ? "Admin dashboard" : "My learning"}
                  </Link>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface-2"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface-2"
                  >
                    <LogIn className="h-4 w-4" /> Log in
                  </Link>
                  <Link href="/register" className="btn-brand btn-sm mt-2 w-full">
                    Sign up free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
