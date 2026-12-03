import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  secret: process.env.BETTER_AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  trustHost: true,
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirects unauthenticated users to /login?callbackUrl=...
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;