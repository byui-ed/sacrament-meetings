import { Suspense } from 'react';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { auth } from '@/auth';
import { EditMeetingForm } from '@/components/edit-meeting-form';
import {
  getMeetingById,
  type SacramentMeeting,
} from '@/lib/meetings-db';

interface EditMeetingPageProps {
  params: Promise<{ id: string }>;
}

function formatSpeakersForTextarea(
  speakers: SacramentMeeting['speakers']
): string {
  if (!Array.isArray(speakers) || speakers.length === 0) return '';
  return speakers
    .map((s) => {
      const name = s.name?.trim() ?? '';
      const topic = s.topic?.trim() ?? '';
      if (!name && !topic) return '';
      return topic ? `${name} - ${topic}` : name;
    })
    .filter(Boolean)
    .join('\n');
}

function formatAnnouncementsForTextarea(announcements: unknown): string {
  if (!Array.isArray(announcements) || announcements.length === 0) return '';
  return announcements
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
    .join('\n');
}

async function EditMeetingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(numericId);
  if (!meeting) {
    notFound();
  }

  return (
    <EditMeetingForm
      meeting={meeting}
      defaultSpeakersText={formatSpeakersForTextarea(meeting.speakers)}
      defaultAnnouncementsText={formatAnnouncementsForTextarea(
        meeting.announcements
      )}
    />
  );
}

export default function EditMeetingPage({ params }: EditMeetingPageProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Sacrament Meeting</h1>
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
            Loading meeting details...
          </div>
        }
      >
        <EditMeetingContent params={params} />
      </Suspense>
    </main>
  );
}