import { SignOutButton } from "@/components/auth/SignOutButton";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-500">Dashboard</p>
            <h1 className="mt-1 text-3xl font-semibold text-zinc-950">
              Welcome, {session.user.name || session.user.email}
            </h1>
          </div>
          <SignOutButton />
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-zinc-500">User ID</dt>
              <dd className="mt-1 break-all text-sm text-zinc-950">
                {session.user.id}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-zinc-500">Email</dt>
              <dd className="mt-1 text-sm text-zinc-950">
                {session.user.email}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
