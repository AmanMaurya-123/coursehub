"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  assertLoginAllowed,
  clearFailedLogins,
  clearSessionCookie,
  createSessionToken,
  recordFailedLogin,
  requireAdmin,
  safeNextPath,
  setSessionCookie,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LEVELS, slugify } from "@/lib/utils";
import { parseYouTubeId } from "@/lib/youtube";

export type AuthState = { error?: string };

const DUMMY_HASH = bcrypt.hashSync("coursehub-dummy-password", 10);

function text(formData: FormData, key: string, max = 4000) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

function checked(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "on" || value === "true" || value === "1";
}

async function clientIp() {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? headerStore.get("x-real-ip") ?? "local").trim().slice(0, 60);
}

function back(path: string, message: string): never {
  const separator = path.includes("?") ? "&" : "?";
  redirect(`${path}${separator}error=${encodeURIComponent(message)}`);
}

async function uniqueSlug(base: string, ignoreId?: string) {
  const root = slugify(base) || "course";
  let slug = root;
  let counter = 2;

  for (;;) {
    const existing = await prisma.course.findUnique({ where: { slug } });
    if (!existing || existing.id === ignoreId) return slug;
    slug = `${root}-${counter}`;
    counter += 1;
  }
}

/** ---------------- Auth ---------------- */

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = text(formData, "email", 254).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(text(formData, "next", 300));

  if (!email || !password) return { error: "Enter your email and password to continue." };
  if (password.length > 200) return { error: "Incorrect email or password." };

  const ip = await clientIp();

  try {
    assertLoginAllowed(email);
    assertLoginAllowed(`ip:${ip}`, 30);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Too many attempts. Try again later." };
  }

  // Admins sign in with the same form as learners; either account type can win here.
  const [adminUser, member] = await Promise.all([
    prisma.adminUser.findUnique({ where: { email } }),
    prisma.user.findUnique({ where: { email } }),
  ]);

  // Always run hash comparisons so response timing does not reveal whether the email exists.
  const [adminValid, memberValid] = await Promise.all([
    bcrypt.compare(password, adminUser?.passwordHash ?? DUMMY_HASH),
    bcrypt.compare(password, member?.passwordHash ?? DUMMY_HASH),
  ]);

  if (adminUser && adminValid) {
    clearFailedLogins(email);
    clearFailedLogins(`ip:${ip}`);
    await setSessionCookie(createSessionToken(adminUser.id, "admin"));
    redirect(next?.startsWith("/admin") ? next : "/admin");
  }

  if (member && memberValid) {
    clearFailedLogins(email);
    clearFailedLogins(`ip:${ip}`);
    await setSessionCookie(createSessionToken(member.id, "user"));
    redirect(next && !next.startsWith("/admin") ? next : "/account");
  }

  recordFailedLogin(email);
  recordFailedLogin(`ip:${ip}`);
  return { error: "Incorrect email or password." };
}

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = text(formData, "name", 80).replace(/\s+/g, " ");
  const email = text(formData, "email", 254).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const next = safeNextPath(text(formData, "next", 300));

  const ip = await clientIp();
  try {
    assertLoginAllowed(`register:ip:${ip}`, 10);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Too many attempts. Try again later." };
  }
  recordFailedLogin(`register:ip:${ip}`);

  if (name.length < 2) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (password.length < 8) return { error: "Choose a password with at least 8 characters." };
  if (password.length > 200) return { error: "That password is too long." };
  if (password !== confirm) return { error: "The two passwords do not match." };

  const [adminClash, userClash] = await Promise.all([
    prisma.adminUser.findUnique({ where: { email }, select: { id: true } }),
    prisma.user.findUnique({ where: { email }, select: { id: true } }),
  ]);

  if (adminClash || userClash) {
    return { error: "An account with this email already exists. Try signing in instead." };
  }

  let created;
  try {
    created = await prisma.user.create({
      data: { name, email, passwordHash: await bcrypt.hash(password, 10) },
      select: { id: true },
    });
  } catch {
    return { error: "We could not create that account. Please try again." };
  }

  clearFailedLogins(`register:ip:${ip}`);
  await setSessionCookie(createSessionToken(created.id, "user"));
  redirect(next && !next.startsWith("/admin") ? next : "/account?welcome=1");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

/** ---------------- Courses ---------------- */

export async function saveCourse(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id", 40);
  const title = text(formData, "title", 160);
  if (!title) back(id ? `/admin/courses/${id}` : "/admin/courses/new", "A course title is required.");

  const level = LEVELS.includes(text(formData, "level") as never) ? text(formData, "level") : "Beginner";
  const categoryId = text(formData, "categoryId", 40);
  const slug = await uniqueSlug(text(formData, "slug", 120) || title, id || undefined);

  const data = {
    title,
    slug,
    subtitle: text(formData, "subtitle", 200),
    description: text(formData, "description", 8000),
    level,
    instructor: text(formData, "instructor", 160),
    duration: text(formData, "duration", 60),
    tagList: text(formData, "tagList", 300),
    featured: checked(formData, "featured"),
    published: checked(formData, "published"),
    categoryId: categoryId || null,
  };

  if (id) {
    await prisma.course.update({ where: { id }, data });
    revalidatePath(`/courses/${slug}`);
    revalidatePath("/admin/courses");
    redirect(`/admin/courses/${id}?saved=1`);
  }

  const created = await prisma.course.create({ data });
  revalidatePath("/courses");
  redirect(`/admin/courses/${created.id}?created=1`);
}

export async function deleteCourse(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  if (!id) return;
  await prisma.course.delete({ where: { id } });
  revalidatePath("/courses");
  revalidatePath("/admin/courses");
  redirect("/admin/courses");
}

export async function toggleCoursePublished(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  if (!id) return;
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) return;
  await prisma.course.update({ where: { id }, data: { published: !course.published } });
  revalidatePath("/courses");
  revalidatePath("/admin/courses");
  revalidatePath(`/courses/${course.slug}`);
}

export async function toggleCourseFeatured(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  if (!id) return;
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) return;
  await prisma.course.update({ where: { id }, data: { featured: !course.featured } });
  revalidatePath("/admin/courses");
  revalidatePath("/");
}

/** ---------------- Lessons ---------------- */

export async function addLesson(formData: FormData) {
  await requireAdmin();
  const courseId = text(formData, "courseId", 40);
  if (!courseId) return;

  const title = text(formData, "title", 200);
  const video = parseYouTubeId(text(formData, "youtube", 300));
  if (!title || !video) {
    back(`/admin/courses/${courseId}`, "A lesson needs a title and a valid YouTube link.");
  }

  const last = await prisma.lesson.findFirst({
    where: { courseId },
    orderBy: { order: "desc" },
  });

  await prisma.lesson.create({
    data: {
      courseId,
      title,
      youtubeId: video,
      duration: text(formData, "duration", 60),
      description: text(formData, "description", 3000),
      order: (last?.order ?? -1) + 1,
    },
  });

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (course) revalidatePath(`/courses/${course.slug}`);
  redirect(`/admin/courses/${courseId}?lessonAdded=1`);
}

export async function updateLesson(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  const courseId = text(formData, "courseId", 40);
  if (!id || !courseId) return;

  const title = text(formData, "title", 200);
  const video = parseYouTubeId(text(formData, "youtube", 300));
  if (!title || !video) back(`/admin/courses/${courseId}`, "A lesson needs a title and a valid YouTube link.");

  await prisma.lesson.update({
    where: { id },
    data: {
      title,
      youtubeId: video,
      duration: text(formData, "duration", 60),
      description: text(formData, "description", 3000),
      order: Number(formData.get("order") ?? 0) || 0,
    },
  });

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (course) revalidatePath(`/courses/${course.slug}`);
  redirect(`/admin/courses/${courseId}?lessonSaved=1`);
}

export async function deleteLesson(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  const courseId = text(formData, "courseId", 40);
  if (!id || !courseId) return;
  await prisma.lesson.delete({ where: { id } });
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (course) revalidatePath(`/courses/${course.slug}`);
  redirect(`/admin/courses/${courseId}?lessonDeleted=1`);
}

export async function moveLesson(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  const courseId = text(formData, "courseId", 40);
  const direction = text(formData, "direction", 8);
  if (!id || !courseId) return;

  const lessons = await prisma.lesson.findMany({
    where: { courseId },
    orderBy: { order: "asc" },
  });
  const index = lessons.findIndex((lesson) => lesson.id === id);
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapWith < 0 || swapWith >= lessons.length) return;

  const current = lessons[index];
  const other = lessons[swapWith];

  await prisma.$transaction([
    prisma.lesson.update({ where: { id: current.id }, data: { order: other.order } }),
    prisma.lesson.update({ where: { id: other.id }, data: { order: current.order } }),
  ]);

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (course) revalidatePath(`/courses/${course.slug}`);
}

/** ---------------- Categories ---------------- */

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  const name = text(formData, "name", 80);
  if (!name) back("/admin/categories", "A category name is required.");

  const base = {
    name,
    emoji: text(formData, "emoji", 8) || "📚",
    description: text(formData, "description", 200),
  };

  if (id) {
    const current = await prisma.category.findUnique({ where: { id } });
    await prisma.category.update({
      where: { id },
      data: { ...base, slug: current && current.name === name ? current.slug : await uniqueCategorySlug(name, id) },
    });
  } else {
    await prisma.category.create({
      data: {
        ...base,
        slug: await uniqueCategorySlug(name),
        order: (await prisma.category.count()) + 1,
      },
    });
  }

  revalidatePath("/categories");
  revalidatePath("/");
  revalidatePath("/admin/categories");
  redirect("/admin/categories?saved=1");
}

async function uniqueCategorySlug(name: string, ignoreId?: string) {
  const root = slugify(name) || "category";
  let slug = root;
  let counter = 2;
  for (;;) {
    const existing = await prisma.category.findUnique({ where: { slug } });
    if (!existing || existing.id === ignoreId) return slug;
    slug = `${root}-${counter}`;
    counter += 1;
  }
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id", 40);
  if (!id) return;
  await prisma.category.delete({ where: { id } });
  revalidatePath("/categories");
  revalidatePath("/courses");
  revalidatePath("/admin/categories");
  redirect("/admin/categories?deleted=1");
}

/** ---------------- Account ---------------- */

export async function updateAccount(formData: FormData) {
  const admin = await requireAdmin();
  const name = text(formData, "name", 80);
  const email = text(formData, "email", 254).toLowerCase();
  if (!name || !email) back("/admin/settings", "Name and email are both required.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    back("/admin/settings", "Enter a valid email address.");
  }

  const clash = await prisma.adminUser.findUnique({ where: { email } });
  if (clash && clash.id !== admin.id) back("/admin/settings", "That email is already in use.");

  const memberClash = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (memberClash) back("/admin/settings", "That email belongs to a learner account.");

  await prisma.adminUser.update({ where: { id: admin.id }, data: { name, email } });
  redirect("/admin/settings?accountSaved=1");
}

export async function changePassword(formData: FormData) {
  const admin = await requireAdmin();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (next.length < 8) back("/admin/settings", "New password must be at least 8 characters.");
  if (next.length > 200) back("/admin/settings", "New password is too long.");
  if (next !== confirm) back("/admin/settings", "New passwords do not match.");

  const record = await prisma.adminUser.findUnique({ where: { id: admin.id } });
  if (!record) redirect("/admin/login");

  const valid = await bcrypt.compare(current, record.passwordHash);
  if (!valid) back("/admin/settings", "Your current password is incorrect.");

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { passwordHash: await bcrypt.hash(next, 10) },
  });
  redirect("/admin/settings?passwordSaved=1");
}
