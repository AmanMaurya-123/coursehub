import Link from "next/link";
import { ArrowUpRight, BookOpen, Github, Youtube } from "lucide-react";
import { prisma } from "@/lib/prisma";

export async function SiteFooter() {
  const categories = await prisma.category.findMany({
    orderBy: { order: "asc" },
    take: 6,
    select: { name: true, slug: true },
  });

  return (
    <footer className="mt-24 border-t border-line bg-surface-2/50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-bg">
              <BookOpen className="h-[18px] w-[18px]" />
            </span>
            <span className="font-display text-xl font-semibold">CourseHub</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            A hand-picked library of the best free video courses on the internet. No paywalls,
            no sign-up — just press play and start learning.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <span className="pill">
              <Youtube className="h-3.5 w-3.5" /> YouTube powered
            </span>
            <span className="pill">Free forever</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/courses" className="text-ink/80 hover:text-ink">All courses</Link></li>
            <li><Link href="/categories" className="text-ink/80 hover:text-ink">Categories</Link></li>
            <li><Link href="/courses?level=Beginner" className="text-ink/80 hover:text-ink">Beginner friendly</Link></li>
            <li><Link href="/courses?sort=featured" className="text-ink/80 hover:text-ink">Featured picks</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">Topics</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/courses?category=${category.slug}`}
                  className="text-ink/80 hover:text-ink"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">Manage</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/admin" className="inline-flex items-center gap-1 text-ink/80 hover:text-ink">
                Admin dashboard <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
            <li>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ink/80 hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" /> Source
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} CourseHub. Built for curious people.</p>
          <p>All videos belong to their original creators.</p>
        </div>
      </div>
    </footer>
  );
}
