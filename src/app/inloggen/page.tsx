import type { Metadata } from "next";
import { Suspense } from "react";
import { safeNextPath } from "@/lib/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Inloggen" };

export default function LoginPage({ searchParams }: PageProps<"/inloggen">) {
  return (
    <main className="content-box mx-auto max-w-[250px] animate-bounce-in motion-reduce:animate-none">
      <Suspense>
        <Login searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Login({ searchParams }: Pick<PageProps<"/inloggen">, "searchParams">) {
  const { next, verlopen } = await searchParams;

  return (
    <>
      {verlopen && (
        <p className="mb-2.5">Je bent uitgelogd. Log opnieuw in om verder te gaan.</p>
      )}
      <LoginForm next={safeNextPath(next)} />
    </>
  );
}
