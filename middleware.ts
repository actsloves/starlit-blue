import { NextResponse, type NextRequest } from "next/server";

// 어드민 보호 — ADMIN_PASSWORD 환경변수가 설정된 경우에만 Basic Auth를 요구한다.
// (로컬에선 미설정 → 열림. 배포 시 Vercel 환경변수로 설정하면 잠긴다.)
export function middleware(req: NextRequest) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return NextResponse.next();

  const auth = req.headers.get("authorization");
  const expected = "Basic " + btoa(`admin:${pw}`);
  if (auth === expected) return NextResponse.next();

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="admin"' },
  });
}

export const config = { matcher: ["/admin/:path*"] };
