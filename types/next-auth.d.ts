import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id?: string;
      login?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }

  interface Profile {
    id?: number;
    login?: string;
    name?: string | null;
    email?: string | null;
    avatar_url?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    githubId?: number;
    login?: string;
    accessToken?: string;
    name?: string | null;
    email?: string | null;
  }
}
