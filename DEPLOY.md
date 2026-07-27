# 배포 가이드 — Vercel

푸른 별(Blue Star)을 Vercel + Neon Postgres + Vercel Blob으로 배포하는 절차.
도메인 예시는 `starlit.blue`.

## 0. 사전 준비 체크리스트

- [ ] Neon Postgres 프로젝트 (DATABASE_URL, DIRECT_URL)
- [ ] 구글 OAuth 클라이언트 (AUTH_GOOGLE_ID / SECRET) + 리디렉트 URI 등록
- [ ] `AUTH_SECRET` 생성 (`npx auth secret`)
- [ ] Vercel Blob 스토어 (BLOB_READ_WRITE_TOKEN)

---

## 1. 데이터베이스 — Neon

1. https://neon.tech 에서 프로젝트 생성.
2. 연결 문자열 두 개 (Vercel의 Neon 통합이 이 이름으로 자동 주입):
   - **Pooled** (`...-pooler...`) → `DATABASE_URL`
   - **Direct** (풀링 없음) → `DATABASE_URL_UNPOOLED`
3. 로컬 `.env`에 두 값을 넣고, **최초 마이그레이션 + 시드**:
   ```bash
   npx prisma migrate dev --name init   # Postgres용 마이그레이션 생성 + 적용
   npm run db:seed                       # 장소(Place) 시드
   ```
4. 생성된 `prisma/migrations/` 를 커밋:
   ```bash
   git add prisma/migrations && git commit -m "Add Postgres init migration"
   ```

> 로컬 개발도 이 Neon DB(또는 Neon의 dev 브랜치)를 그대로 사용하면 됩니다.

## 2. 사진 저장 — Vercel Blob

- Vercel 프로젝트 → **Storage → Blob** 스토어 생성 후 프로젝트에 연결.
- 연결하면 `BLOB_READ_WRITE_TOKEN` 이 자동 주입됩니다.
- 없으면 업로드가 `public/uploads`로 폴백되는데, **서버리스에선 파일이 사라지므로 배포엔 필수**입니다.

## 3. 구글 OAuth

Google Cloud Console → API 및 서비스 → 사용자 인증 정보 → OAuth 2.0 클라이언트(웹):

- **승인된 리디렉트 URI**에 모두 추가:
  - `http://localhost:3000/api/auth/callback/google`
  - `https://starlit.blue/api/auth/callback/google`
  - (Vercel 프리뷰도 쓰려면 프리뷰 도메인 콜백도 추가)

## 4. Vercel 환경변수

Vercel 프로젝트 → Settings → Environment Variables (Production):

| 변수 | 값 |
|---|---|
| `DATABASE_URL` | Neon pooled URL (통합이 자동 주입) |
| `DATABASE_URL_UNPOOLED` | Neon direct URL (통합이 자동 주입) |
| `AUTH_SECRET` | `npx auth secret` 결과 |
| `AUTH_GOOGLE_ID` | 구글 클라이언트 ID |
| `AUTH_GOOGLE_SECRET` | 구글 클라이언트 시크릿 |
| `NEXT_PUBLIC_SITE_URL` | `https://starlit.blue` |
| `BLOB_READ_WRITE_TOKEN` | Blob 연결 시 자동 |
| `ADMIN_PASSWORD` | (선택) `/admin` 보호 |

## 5. 빌드 설정

- `postinstall: prisma generate` 로 Prisma 클라이언트는 빌드 시 자동 생성됩니다.
- **마이그레이션 적용** 방법 (택1):
  - **(권장)** Vercel → Settings → Build Command 를
    `prisma migrate deploy && next build` 로 오버라이드 → 배포마다 자동 적용.
  - 또는 스키마 변경 시마다 로컬에서 `npm run db:deploy` (배포 DB 대상) 수동 실행.

## 6. 배포

1. GitHub 저장소(`actsloves/starlit-blue`)를 Vercel에 Import.
2. 위 환경변수 설정 → **Deploy**.
3. 커스텀 도메인 `starlit.blue` 연결 (Vercel → Domains).
4. 최초 1회 장소 시드가 안 되어 있으면 배포 DB 대상으로 실행:
   ```bash
   npm run db:seed        # .env가 배포 DATABASE_URL을 가리킬 때
   ```

## 7. 배포 후 확인

- [ ] `/` 로딩 · 구글 로그인 → 자리 만들기 → 메모리얼 생성
- [ ] 사진 업로드가 Blob URL(`*.public.blob.vercel-storage.com`)로 저장되는지
- [ ] 공유 링크(`/memorial/[id]`)가 로그아웃 상태·타 기기에서 열리는지
- [ ] 방명록·댓글 작성
- [ ] `/admin` 접근이 `ADMIN_PASSWORD`로 보호되는지

---

### 참고 / 주의

- **SQLite → Postgres 전환됨**: 기존 로컬 `prisma/dev.db`는 더 이상 사용하지 않습니다.
- Server Action 사진 업로드 한도는 `next.config.ts`의 `bodySizeLimit: "12mb"`.
- `middleware.ts`는 Next 16에서 `proxy`로의 이관 권고(deprecation) 경고가 뜨지만 동작에는 문제 없습니다.
