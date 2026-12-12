import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCurrentAccount } from "@/lib/auth";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const account = await getCurrentAccount();

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-16 border-b border-line" />}>
        <SiteHeader account={account} />
      </Suspense>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
