import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

const baseURL =
  process.env.BETTER_AUTH_URL ??
  process.env.NEXTAUTH_URL ??
  "http://localhost:3000";

const secret = process.env.BETTER_AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;

export const auth = betterAuth({
  appName: "GitHub Repo Manager",
  baseURL,
  secret,
  trustedOrigins: [baseURL],

  socialProviders: {
    github: {
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
      scope: ["read:user", "user:email", "repo", "delete_repo"],
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 24 hours
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days (stateless mode)
      strategy: "jwe", // Encrypted session cookie
      refreshCache: true,
    },
  },

  account: {
    storeStateStrategy: "cookie",
    storeAccountCookie: true, // Required for stateless OAuth access tokens
    encryptOAuthTokens: true, // AES-256-GCM encryption
  },

  rateLimit: {
    enabled: true,
    window: 10,
    max: 100,
  },

  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
    defaultCookieAttributes: {
      sameSite: "lax",
      httpOnly: true,
    },
  },

  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
