import { prisma } from "@/lib/prisma";

export type ContinueCourse = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: string;
  category: string | null;
  cover: string | null;
  totalLessons: number;
  completedLessons: number;
  percent: number;
  lastLessonId: string;
  lastLessonTitle: string;
  lastViewedAt: Date;
};

/**
 * Every published course the learner has touched, newest activity first.
 * Used both for the "Continue learning" cards and the account stats.
 */
export async function getContinueCourses(userId: string, take = 4): Promise<ContinueCourse[]> {
  const courses = await prisma.course.findMany({
    where: {
      published: true,
      lessons: { some: { progress: { some: { userId } } } },
    },
    select: {
      id: true,
      slug: true,
      title: true,
      subtitle: true,
      level: true,
      category: { select: { name: true } },
      lessons: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          youtubeId: true,
          progress: {
            where: { userId },
            select: { completed: true, lastViewedAt: true },
          },
        },
      },
    },
  });

  const result: ContinueCourse[] = [];

  for (const course of courses) {
    const viewed = course.lessons
      .filter((lesson) => lesson.progress.length > 0)
      .sort(
        (a, b) =>
          b.progress[0].lastViewedAt.getTime() - a.progress[0].lastViewedAt.getTime(),
      );

    const last = viewed[0];
    if (!last) continue;

    const completedLessons = course.lessons.filter(
      (lesson) => lesson.progress[0]?.completed,
    ).length;
    const totalLessons = course.lessons.length;
    const lastViewedAt = last.progress[0].lastViewedAt;

    result.push({
      id: course.id,
      slug: course.slug,
      title: course.title,
      subtitle: course.subtitle,
      level: course.level,
      category: course.category?.name ?? null,
      cover: course.lessons[0]?.youtubeId ?? null,
      totalLessons,
      completedLessons,
      percent: totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0,
      lastLessonId: last.id,
      lastLessonTitle: last.title,
      lastViewedAt,
    });
  }

  return result
    .sort((a, b) => b.lastViewedAt.getTime() - a.lastViewedAt.getTime())
    .slice(0, take);
}

export async function getCourseProgress(userId: string, courseId: string) {
  const rows = await prisma.lessonProgress.findMany({
    where: { userId, lesson: { courseId } },
    orderBy: { lastViewedAt: "desc" },
    select: { lessonId: true, completed: true },
  });

  return {
    completedLessonIds: rows.filter((row) => row.completed).map((row) => row.lessonId),
    lastLessonId: rows[0]?.lessonId ?? null,
  };
}
