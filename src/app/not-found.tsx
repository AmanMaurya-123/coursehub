import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20">
      <div className="max-w-md text-center">
        <p className="font-display text-[6rem] leading-none text-brand">404</p>
        <h1 className="mt-2 font-display text-3xl">This page took a different course</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The link you followed doesn&apos;t exist — or the course moved. Try the library instead.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" /> Go home
          </Link>
          <Link href="/courses" className="btn-ghost">
            <Compass className="h-4 w-4" /> Browse courses
          </Link>
        </div>
      </div>
    </div>
  );
}
