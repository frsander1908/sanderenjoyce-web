import type { Route } from "next";
import Link from "next/link";
import { Suspense } from "react";

/** A page with a heading; what comes from the API appears as soon as it is there. */
export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 md:p-0">
      <h1 className="mb-4 text-[24px]/[1.1] font-medium">{title}</h1>
      <Suspense fallback={<p>Laden…</p>}>{children}</Suspense>
    </div>
  );
}

export function TextLink<T extends string>({
  href,
  children,
}: {
  href: Route<T>;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-[#428bca] hover:text-[#2a6496] hover:underline">
      {children}
    </Link>
  );
}
