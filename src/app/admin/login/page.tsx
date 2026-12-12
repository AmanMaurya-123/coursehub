import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * Admins use the same unified sign-in page as learners. Successful admin
 * credentials land on /admin, so this route simply forwards there.
 */
export default function AdminLoginPage() {
  redirect("/login?next=%2Fadmin");
}
