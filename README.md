# 별의 뜰 · Starlit Garden

세상을 떠난 반려동물을 위한, 고요하고 경건한 온라인 추모 공간.
보고 싶을 때 언제든 찾아올 수 있는 — 그 아이만의 단 하나의 자리.

> 무드: 깊은 황혼. 절제된 여백과 느린 페이드. 먼저 느끼게 하고, 권하지 않는다.

## 스택

- **Next.js 16** (App Router, React 19, Turbopack) · TypeScript
- **Tailwind CSS v4**
- **Prisma + PostgreSQL** (로컬·배포 모두 Neon)
- **Auth.js v5** — 구글 로그인 (JWT 세션)
- **Vercel Blob** — 사진 저장 (로컬은 `public/uploads` 폴백)
- i18n: 쿠키 기반 로케일 (en/ko)

## 주요 기능

- **첫 안치 의식**(온보딩): 이름 · 출생~사망(또는 함께한 날수) · 사진 · 비석 문구 · 자리(장소) 고르기
- **자리(장소)**: 준비된 유채화 장면 캐러셀 + 직접 찍은 사진 업로드
- **메모리얼 페이지**: 공유 링크 · 갤러리(라이트박스) · "그 아이에게 남기는 말"(방명록·댓글)
- **구글 로그인**: 계정에 자리를 연결, 오른쪽 위 "내 아이들"에서 언제든 방문
- **어드민** `/admin`: 장소별 타이틀·설명 관리 (Basic Auth)
- 반응형: 모바일(아이폰·갤럭시) ~ 태블릿 ~ 데스크탑(1024–1920)

## 로컬 개발

```bash
npm install
cp .env.example .env        # 값 채우기 (아래)
npx prisma migrate dev      # 스키마 적용
npm run db:seed             # 장소(Place) 시드
npm run dev                 # http://localhost:3000
```

필수 환경변수(`.env`) — 자세한 설명은 `.env.example` 참고:

| 변수 | 설명 |
|---|---|
| `DATABASE_URL` / `DIRECT_URL` | Neon Postgres (풀링 / 직접) |
| `AUTH_SECRET` | 세션 서명 키 (`npx auth secret`) |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | 구글 OAuth 클라이언트 |
| `NEXT_PUBLIC_SITE_URL` | 절대 URL (로컬은 `http://localhost:3000`) |
| `BLOB_READ_WRITE_TOKEN` | (선택) 없으면 로컬 폴백 |
| `ADMIN_PASSWORD` | (선택) `/admin` Basic Auth |

> 구글 자격증명 없이도 개발 모드에선 "테스트 계정으로 계속"(dev 로그인)으로 흐름을 확인할 수 있어요.

## 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` / `start` | 프로덕션 빌드 / 실행 |
| `npm run db:deploy` | `prisma migrate deploy` (배포 DB에 마이그레이션 적용) |
| `npm run db:seed` | 장소(Place) 시드 |

## 구조

```
app/            라우트 (/, /begin, /memorial/[id], /enter, /terms, /privacy, /admin, /api/auth)
  actions/      Server Actions (memorial, guestbook, place)
components/     온보딩(Rite)·메모리얼·공용 UI
lib/            db · i18n · places · storage · ids · fmt
prisma/         schema.prisma · seed-places.ts
public/images/  장소(유채화) 이미지 · world-1
auth.ts         Auth.js 설정
middleware.ts   /admin Basic Auth
```

## 배포

Vercel 배포 절차는 [`DEPLOY.md`](./DEPLOY.md) 참고.
