"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createComment } from "@/app/actions/guestbook";
import { useI18n } from "../LocaleProvider";

// 글에 다는 댓글. 로그인 상태면 이름 칸 숨김.
export default function CommentForm({ postId, memorialId, signedIn }: { postId: string; memorialId: string; signedIn: boolean }) {
  const t = useI18n().dict.memorial.comment;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();

  const submit = () => {
    const fd = new FormData();
    fd.set("postId", postId);
    fd.set("memorialId", memorialId);
    fd.set("authorName", name);
    fd.set("body", body);
    start(async () => {
      const res = await createComment(fd);
      if ("ok" in res) {
        setBody("");
        setOpen(false);
        router.refresh();
      }
    });
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-xs text-[var(--silver-faint)] transition-colors hover:text-[var(--silver-dim)]">
        {t.open}
      </button>
    );
  }

  return (
    <div className="mt-2 flex w-full flex-col gap-2">
      {!signedIn && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          className="w-full border-b border-[rgba(217,214,236,0.14)] bg-transparent pb-1 text-xs font-light text-[var(--silver)] outline-none placeholder:text-[var(--silver-faint)]"
        />
      )}
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        placeholder={t.bodyPlaceholder}
        className="soft-scroll max-h-[30svh] min-h-[4.5rem] w-full resize-y border-b border-[rgba(217,214,236,0.14)] bg-transparent pb-1 text-xs font-light leading-relaxed text-[var(--silver)] outline-none placeholder:text-[var(--silver-faint)]"
      />
      <div className="flex items-center gap-3 self-end">
        <button type="button" onClick={() => setOpen(false)} className="text-xs text-[var(--silver-faint)]">
          {t.close}
        </button>
        <button type="button" onClick={submit} disabled={pending || !body.trim()} className="text-xs text-[var(--silver-dim)] hover:text-[var(--silver)] disabled:opacity-30">
          {pending ? t.pending : t.submit}
        </button>
      </div>
    </div>
  );
}
