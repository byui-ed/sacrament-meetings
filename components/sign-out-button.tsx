// components/sign-out-button.tsx
import { signOut } from '@/auth';

export function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/' });
      }}
    >
      <button type="submit" className="rounded border px-3 py-1.5 text-sm">
        Sign Out
      </button>
    </form>
  );
}