import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminNotice } from "@/components/admin/admin-notice";
import { CourseForm } from "@/components/admin/course-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: { absolute: "New course · CourseHub Admin" } };

export default async function NewCoursePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const categories = await prisma.category.findMany({
    orderBy: { order: "asc" },
    select: { id: true, name: true, emoji: true },
  });

  return (
    <>
      <AdminPageHeader
        title="New course"
        description="Create a course, then add the YouTube lessons that belong to it."
      />
      <AdminNotice error={error} />
      <CourseForm categories={categories} />
    </>
  );
}
