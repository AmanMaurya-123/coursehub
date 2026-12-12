import { ChevronDown, FolderTree, Plus, Trash2 } from "lucide-react";
import { deleteCategory, saveCategory } from "@/app/admin/actions";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminNotice } from "@/components/admin/admin-notice";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "Categories · CourseHub Admin" } };

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  const query = await searchParams;
  const categories = await prisma.category.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { courses: true } } },
  });

  const success = query.saved ? "Category saved." : query.deleted ? "Category deleted." : undefined;

  return (
    <>
      <AdminPageHeader
        title="Categories"
        description="Topics used to group courses across the site. Keep them broad and useful."
      />

      <AdminNotice error={query.error} success={success} />

      <section className="card overflow-hidden">
        <div className="flex items-center gap-2 border-b border-line bg-surface-2/50 px-5 py-3">
          <Plus className="h-4 w-4 text-brand" />
          <h2 className="text-sm font-semibold">Add a category</h2>
        </div>
        <form action={saveCategory} className="p-5">
          <div className="grid gap-4 sm:grid-cols-[90px_1fr_1.6fr]">
            <div>
              <label htmlFor="emoji" className="label">Icon</label>
              <input
                id="emoji"
                name="emoji"
                defaultValue="📚"
                maxLength={4}
                className="input text-center text-lg"
              />
            </div>
            <div>
              <label htmlFor="name" className="label">Name *</label>
              <input id="name" name="name" required placeholder="e.g. Game Development" className="input" />
            </div>
            <div>
              <label htmlFor="description" className="label">Short description</label>
              <input
                id="description"
                name="description"
                placeholder="What lives in this category?"
                className="input"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button type="submit" className="btn-brand btn-sm">
              <Plus className="h-3.5 w-3.5" /> Add category
            </button>
          </div>
        </form>
      </section>

      <div className="mt-8 grid gap-3">
        {categories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
            <FolderTree className="mx-auto h-6 w-6 text-muted" />
            <p className="mt-3 text-sm text-muted">No categories yet — add your first one above.</p>
          </div>
        )}

        {categories.map((category) => (
          <div key={category.id} className="card">
            <div className="flex flex-wrap items-center gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-xl">
                {category.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{category.name}</p>
                <p className="truncate text-[11px] text-muted">
                  /{category.slug} · {category._count.courses}{" "}
                  {category._count.courses === 1 ? "course" : "courses"}
                </p>
              </div>
              <p className="hidden max-w-sm flex-1 truncate text-xs text-muted md:block">
                {category.description || "No description"}
              </p>
              <form action={deleteCategory}>
                <input type="hidden" name="id" value={category.id} />
                <ConfirmButton
                  message={`Delete "${category.name}"? Courses in it will become uncategorised.`}
                  className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-rose-500/10 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </ConfirmButton>
              </form>
            </div>

            <details className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-xs font-medium text-muted transition hover:text-ink">
                Edit category
                <ChevronDown className="h-3.5 w-3.5 transition group-open:rotate-180" />
              </summary>
              <form action={saveCategory} className="border-t border-line/70 p-4">
                <input type="hidden" name="id" value={category.id} />
                <div className="grid gap-4 sm:grid-cols-[90px_1fr_1.6fr]">
                  <div>
                    <label className="label">Icon</label>
                    <input name="emoji" defaultValue={category.emoji} maxLength={4} className="input text-center text-lg" />
                  </div>
                  <div>
                    <label className="label">Name</label>
                    <input name="name" defaultValue={category.name} required className="input" />
                  </div>
                  <div>
                    <label className="label">Description</label>
                    <input name="description" defaultValue={category.description} className="input" />
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button type="submit" className="btn-primary btn-sm">Save category</button>
                </div>
              </form>
            </details>
          </div>
        ))}
      </div>
    </>
  );
}
