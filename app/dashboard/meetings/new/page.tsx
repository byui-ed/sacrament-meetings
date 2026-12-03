import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { NewMeetingForm } from '@/components/new-meeting-form';

async function NewMeetingGuard() {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  return <NewMeetingForm />;
}

export default function NewMeetingPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">New Sacrament Meeting</h1>
        <Link
          href="/dashboard/meetings"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Back to Meetings
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border p-6 text-sm text-slate-500">
            Loading form...
          </div>
        }
      >
        <NewMeetingGuard />
      </Suspense>
    </main>
  );
}