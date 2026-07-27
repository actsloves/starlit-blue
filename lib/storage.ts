import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";

// 사진 저장. 배포(Vercel Blob 토큰 있음) → Blob, 로컬(토큰 없음) → public/uploads.
// (Vercel 서버리스의 런타임 파일쓰기는 영속되지 않으므로 배포 시 반드시 Blob.)
export async function putImage(file: File): Promise<{ url: string }> {
  const ext = (file.type.split("/")[1] ?? "bin").replace("jpeg", "jpg").replace("svg+xml", "svg");
  const name = `${nanoid(14)}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`uploads/${name}`, file, { access: "public" });
    return { url: blob.url };
  }

  // 로컬 폴백
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, name), bytes);
  return { url: `/uploads/${name}` };
}

// 사진 삭제 — 실패해도 앱 흐름을 막지 않는다(best-effort).
export async function deleteImage(url: string): Promise<void> {
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN && url.startsWith("http")) {
      const { del } = await import("@vercel/blob");
      await del(url);
      return;
    }
    if (url.startsWith("/uploads/")) {
      const { unlink } = await import("node:fs/promises");
      await unlink(path.join(process.cwd(), "public", url.replace(/^\//, "")));
    }
  } catch {
    // 파일이 이미 없거나 삭제 실패 — 무시
  }
}
