"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { auth } from "@/auth";

function str(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

// 로그인 상태면 계정 이름을 작성자로(폼 이름은 무시). 아니면 폼 이름(비면 익명).
async function resolveAuthor(fd: FormData): Promise<string> {
  const session = await auth();
  return session?.user?.name || str(fd.get("authorName"));
}

// 그 아이에게 남기는 말 — 로그인 불필요.
export async function createPost(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const memorialId = str(fd.get("memorialId"));
  const authorName = await resolveAuthor(fd);
  const body = str(fd.get("body"));
  if (!memorialId || !body) return { error: "한마디를 남겨주세요." };

  const exists = await db.memorial.findUnique({ where: { id: memorialId }, select: { id: true } });
  if (!exists) return { error: "메모리얼을 찾을 수 없어요." };

  await db.guestbookPost.create({ data: { memorialId, authorName, body } });
  revalidatePath(`/memorial/${memorialId}`);
  return { ok: true };
}

// 방명록 글에 달린 댓글.
export async function createComment(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const postId = str(fd.get("postId"));
  const memorialId = str(fd.get("memorialId")); // revalidate용
  const authorName = await resolveAuthor(fd);
  const body = str(fd.get("body"));
  if (!postId || !body) return { error: "댓글을 남겨주세요." };

  const post = await db.guestbookPost.findUnique({ where: { id: postId }, select: { id: true } });
  if (!post) return { error: "글을 찾을 수 없어요." };

  await db.comment.create({ data: { postId, authorName, body } });
  if (memorialId) revalidatePath(`/memorial/${memorialId}`);
  return { ok: true };
}
