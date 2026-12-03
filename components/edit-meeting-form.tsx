'use client';

import Link from 'next/link';
import { useActionState, useMemo } from 'react';
import { updateMeeting, type MeetingActionState } from '@/lib/actions';
import type { SacramentMeeting } from '@/lib/meetings-db';

interface EditMeetingFormProps {
  meeting: SacramentMeeting;
  defaultSpeakersText: string;
  defaultAnnouncementsText: string;
}

const initialState: MeetingActionState = {
  errors: {},
  message: null,
};

function toDateInputValue(value: unknown): string {
  if (!value) return '';
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  return str.length >= 10 ? str.slice(0, 10) : str;
}

export function EditMeetingForm({
  meeting,
  defaultSpeakersText,
  defaultAnnouncementsText,
}: EditMeetingFormProps) {
  const updateMeetingWithId = useMemo(
    () => updateMeeting.bind(null, String(meeting.id)),
    [meeting.id]
  );

  const [state, formAction, isPending] = useActionState(
    updateMeetingWithId,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4 rounded-xl border p-6">
      {state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300"
        >
          {state.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="block text-sm font-medium">
            Date (YYYY-MM-DD)
          </label>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={toDateInputValue(meeting.date)}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.date?.[0] && (
            <p className="mt-1 text-xs text-red-600">{state.errors.date[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="meetingType" className="block text-sm font-medium">
            Meeting Type
          </label>
          <input
            id="meetingType"
            name="meetingType"
            type="text"
            defaultValue={meeting.meetingType ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.meetingType?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.meetingType[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="presiding" className="block text-sm font-medium">
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            type="text"
            defaultValue={meeting.presiding ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.presiding?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.presiding[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="conducting" className="block text-sm font-medium">
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            type="text"
            defaultValue={meeting.conducting ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.conducting?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.conducting[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="openingHymnNumber"
            className="block text-sm font-medium"
          >
            Opening Hymn #
          </label>
          <input
            id="openingHymnNumber"
            name="openingHymnNumber"
            type="text"
            defaultValue={String(meeting.openingHymn?.number ?? '')}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.openingHymnNumber?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.openingHymnNumber[0]}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="openingHymnTitle"
            className="block text-sm font-medium"
          >
            Opening Hymn Title
          </label>
          <input
            id="openingHymnTitle"
            name="openingHymnTitle"
            type="text"
            defaultValue={meeting.openingHymn?.title ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.openingHymnTitle?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.openingHymnTitle[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="openingPrayer" className="block text-sm font-medium">
          Opening Prayer
        </label>
        <input
          id="openingPrayer"
          name="openingPrayer"
          type="text"
          defaultValue={meeting.openingPrayer ?? ''}
          required
          suppressHydrationWarning
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
        {state.errors?.openingPrayer?.[0] && (
          <p className="mt-1 text-xs text-red-600">
            {state.errors.openingPrayer[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="sacramentHymnNumber"
            className="block text-sm font-medium"
          >
            Sacrament Hymn #
          </label>
          <input
            id="sacramentHymnNumber"
            name="sacramentHymnNumber"
            type="text"
            defaultValue={String(meeting.sacramentHymn?.number ?? '')}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.sacramentHymnNumber?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.sacramentHymnNumber[0]}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="sacramentHymnTitle"
            className="block text-sm font-medium"
          >
            Sacrament Hymn Title
          </label>
          <input
            id="sacramentHymnTitle"
            name="sacramentHymnTitle"
            type="text"
            defaultValue={meeting.sacramentHymn?.title ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.sacramentHymnTitle?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.sacramentHymnTitle[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="closingHymnNumber"
            className="block text-sm font-medium"
          >
            Closing Hymn #
          </label>
          <input
            id="closingHymnNumber"
            name="closingHymnNumber"
            type="text"
            defaultValue={String(meeting.closingHymn?.number ?? '')}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.closingHymnNumber?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.closingHymnNumber[0]}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="closingHymnTitle"
            className="block text-sm font-medium"
          >
            Closing Hymn Title
          </label>
          <input
            id="closingHymnTitle"
            name="closingHymnTitle"
            type="text"
            defaultValue={meeting.closingHymn?.title ?? ''}
            required
            suppressHydrationWarning
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
          {state.errors?.closingHymnTitle?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.errors.closingHymnTitle[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="closingPrayer" className="block text-sm font-medium">
          Closing Prayer
        </label>
        <input
          id="closingPrayer"
          name="closingPrayer"
          type="text"
          defaultValue={meeting.closingPrayer ?? ''}
          required
          suppressHydrationWarning
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
        {state.errors?.closingPrayer?.[0] && (
          <p className="mt-1 text-xs text-red-600">
            {state.errors.closingPrayer[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="speakersText" className="block text-sm font-medium">
          Speakers (one per line: Name - Topic)
        </label>
        <textarea
          id="speakersText"
          name="speakersText"
          rows={4}
          defaultValue={defaultSpeakersText}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
        {state.errors?.speakersText?.[0] && (
          <p className="mt-1 text-xs text-red-600">
            {state.errors.speakersText[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="announcementsText"
          className="block text-sm font-medium"
        >
          Announcements (one per line)
        </label>
        <textarea
          id="announcementsText"
          name="announcementsText"
          rows={4}
          defaultValue={defaultAnnouncementsText}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
        {state.errors?.announcementsText?.[0] && (
          <p className="mt-1 text-xs text-red-600">
            {state.errors.announcementsText[0]}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Link
          href="/dashboard/meetings"
          className="rounded-lg border px-4 py-2 text-sm font-medium"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          aria-disabled={isPending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? 'Updating...' : 'Update Meeting'}
        </button>
      </div>
    </form>
  );
}