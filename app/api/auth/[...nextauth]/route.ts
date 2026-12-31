import NextAuth, { type NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
      issuer: "https://github.com/login/oauth",
      authorization: {
        params: {
          scope: "read:user user:email repo delete_repo",
        },
      },
    }),
  ],

  pages: {
    signIn: "/",
    error: "/",
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  callbacks: {
    async jwt({ token, user, account, profile }) {
      if (account?.provider === "github") {
        token.accessToken = account.access_token;
        token.githubId = profile?.id;
        token.login = profile?.login;
        token.name = profile?.name;
        token.email = profile?.email;
      }

      if (user?.id) {
        token.id = user.id;
      }

      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken;
        session.user.id = token.id;
        session.user.login = token.login;
        session.user.name = token.name;
        session.user.email = token.email;
      }
      return session;
    },

    async signIn({ account, profile }) {
      if (account?.provider === "github") {
        if (!profile?.login) {
          console.error("GitHub profile missing login");
          return false;
        }
        return true;
      }
      return true;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
  debug: false,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
