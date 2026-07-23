import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { db } from "@/lib/db";

// Auth.js v5 — 구글 로그인(JWT 세션). 로그인 시 User를 DB에 upsert하고 token에 db id 보관.
// 개발 환경에선 구글 자격증명 없이도 테스트할 수 있게 dev 로그인(Credentials) 추가.
const devProvider = Credentials({
  id: "dev",
  name: "Dev",
  credentials: {},
  authorize: async () => ({ id: "dev", email: "dev@local.test", name: "Dev User", image: null }),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true, // Vercel/커스텀 도메인 뒤에서 호스트 신뢰
  providers: process.env.NODE_ENV !== "production" ? [Google, devProvider] : [Google],
  session: { strategy: "jwt" },
  pages: { signIn: "/enter" },
  callbacks: {
    async jwt({ token, user }) {
      // 로그인 순간(user 존재)에만 DB upsert.
      if (user?.email) {
        const email = user.email.toLowerCase();
        const dbUser = await db.user.upsert({
          where: { email },
          update: { name: user.name ?? undefined, image: user.image ?? undefined },
          create: { email, name: user.name ?? null, image: user.image ?? null },
        });
        token.uid = dbUser.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.uid && session.user) {
        (session.user as { id?: string }).id = token.uid as string;
      }
      return session;
    },
  },
});

// 현재 로그인 사용자의 DB id (없으면 null).
export async function currentUserId(): Promise<string | null> {
  const session = await auth();
  return (session?.user as { id?: string } | undefined)?.id ?? null;
}
