import Link from "next/link";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            NextAuth + Prisma + SQLite
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Authentication starter for this Next.js app.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">
            Register with an email and password, sign in with credentials, and
            view a protected dashboard backed by a local SQLite database.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {session?.user ? (
            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white transition hover:bg-zinc-800"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 px-5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100"
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-zinc-950">Auth.js</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Credentials provider with custom login and register pages.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-zinc-950">Prisma</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Typed database client generated from the local schema.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-zinc-950">SQLite</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Local development database stored under the Prisma folder.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
