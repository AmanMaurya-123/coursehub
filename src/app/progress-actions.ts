"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type ProgressResult = { ok: boolean; authenticated: boolean };

const MAX_LESSON_ID = 40;

function refreshProgressViews() {
  revalidatePath("/");
  revalidatePath("/account");
}

export async function setLessonCompleted(
  lessonId: string,
  completed: boolean,
): Promise<ProgressResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, authenticated: false };

  const id = typeof lessonId === "string" ? lessonId.slice(0, MAX_LESSON_ID) : "";
  if (!id) return { ok: false, authenticated: true };

  const lesson = await prisma.lesson.findUnique({ where: { id }, select: { id: true } });
  if (!lesson) return { ok: false, authenticated: true };

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId: id } },
    create: { userId: user.id, lessonId: id, completed: Boolean(completed) },
    update: { completed: Boolean(completed), lastViewedAt: new Date() },
  });

  refreshProgressViews();
  return { ok: true, authenticated: true };
}

export async function recordLessonView(lessonId: string): Promise<ProgressResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, authenticated: false };

  const id = typeof lessonId === "string" ? lessonId.slice(0, MAX_LESSON_ID) : "";
  if (!id) return { ok: false, authenticated: true };

  const lesson = await prisma.lesson.findUnique({ where: { id }, select: { id: true } });
  if (!lesson) return { ok: false, authenticated: true };

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId: id } },
    create: { userId: user.id, lessonId: id, completed: false },
    update: { lastViewedAt: new Date() },
  });

  refreshProgressViews();
  return { ok: true, authenticated: true };
}

export async function resetCourseProgress(courseId: string): Promise<ProgressResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, authenticated: false };

  const id = typeof courseId === "string" ? courseId.slice(0, MAX_LESSON_ID) : "";
  if (!id) return { ok: false, authenticated: true };

  const lessons = await prisma.lesson.findMany({
    where: { courseId: id },
    select: { id: true },
  });
  if (!lessons.length) return { ok: false, authenticated: true };

  await prisma.lessonProgress.deleteMany({
    where: { userId: user.id, lessonId: { in: lessons.map((lesson) => lesson.id) } },
  });

  refreshProgressViews();
  return { ok: true, authenticated: true };
}

/**
 * One-time import of progress that was stored in the browser before signing in.
 * Existing database progress always wins and ordering is left untouched.
 */
export async function mergeLessonProgress(
  courseId: string,
  lessonIds: string[],
): Promise<ProgressResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, authenticated: false };

  const id = typeof courseId === "string" ? courseId.slice(0, MAX_LESSON_ID) : "";
  if (!id) return { ok: false, authenticated: true };

  const wanted = Array.from(
    new Set(
      (Array.isArray(lessonIds) ? lessonIds : [])
        .filter((value): value is string => typeof value === "string")
        .map((value) => value.slice(0, MAX_LESSON_ID))
        .slice(0, 300),
    ),
  );
  if (!wanted.length) return { ok: true, authenticated: true };

  const lessons = await prisma.lesson.findMany({
    where: { courseId: id, id: { in: wanted } },
    select: { id: true },
  });
  if (!lessons.length) return { ok: true, authenticated: true };

  await prisma.$transaction(
    lessons.map((lesson) =>
      prisma.lessonProgress.upsert({
        where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
        create: {
          userId: user.id,
          lessonId: lesson.id,
          completed: true,
          lastViewedAt: new Date(0),
        },
        update: { completed: true },
      }),
    ),
  );

  refreshProgressViews();
  return { ok: true, authenticated: true };
}
