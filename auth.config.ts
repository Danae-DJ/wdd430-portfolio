
import type { NextAuthConfig } from "next-auth";

export default {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      const isPrivateRoute =
        pathname === "/projects/create" ||
        /^\/projects\/[^/]+\/edit$/.test(pathname);

      if (isPrivateRoute) {
        return isLoggedIn;
      }

      if (isLoggedIn && pathname === "/login") {
        return Response.redirect(new URL("/projects", nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
