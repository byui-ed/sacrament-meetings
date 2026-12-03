import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { SignOutButton } from '@/components/sign-out-button';

async function DashboardContent() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold">Sacrament Meetings Dashboard</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Signed in as {session.user.name ?? session.user.email}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/meetings/new"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            New Meeting
          </Link>
          <SignOutButton />
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/dashboard/meetings"
          className="rounded-xl border p-6 hover:border-blue-500 transition-colors"
        >
          <h2 className="text-lg font-semibold">Manage Meetings</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            View scheduled meetings, edit agendas or notes, and delete past entries.
          </p>
        </Link>

        <Link
          href="/meetings"
          className="rounded-xl border p-6 hover:border-blue-500 transition-colors"
        >
          <h2 className="text-lg font-semibold">Public Meeting Schedule</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Preview the read-only public view seen by visitors.
          </p>
        </Link>
      </section>
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <Suspense
        fallback={
          <div className="rounded-xl border p-6 text-sm text-slate-500">
            Loading dashboard...
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </main>
  );
}