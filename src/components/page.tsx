import type { Route } from "next";
import Link from "next/link";
import { Suspense } from "react";

/**
 * A page; what comes from the API appears as soon as it is there. Without a title when the heading
 * itself comes from the API: then the content has a <Heading>.
 */
export function Page({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="p-4 md:p-0">
      {title && <Heading>{title}</Heading>}
      <Suspense fallback={<p>Laden…</p>}>{children}</Suspense>
    </div>
  );
}

export function Heading({ children }: { children: React.ReactNode }) {
  return <h1 className="mb-4 text-[24px]/[1.1] font-medium">{children}</h1>;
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
