"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/app/actions/guestbook";
import { useI18n } from "../LocaleProvider";
import { fmt } from "@/lib/fmt";

// 그 아이에게 남기는 말 — 로그인 불필요. 로그인 상태면 이름 칸 숨김(계정 이름 자동).
export default function GuestbookForm({
  memorialId,
  petName,
  signedIn,
}: {
  memorialId: string;
  petName: string;
  signedIn: boolean;
}) {
  const t = useI18n().dict.memorial.guestbook;
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  const submit = () => {
    setError(null);
    const fd = new FormData();
    fd.set("memorialId", memorialId);
    fd.set("authorName", name);
    fd.set("body", body);
    start(async () => {
      const res = await createPost(fd);
      if ("ok" in res) {
        setBody("");
        router.refresh();
      } else {
        setError(res.error);
      }
    });
  };

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      {!signedIn && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          className="w-full border-b border-[rgba(217,214,236,0.18)] bg-transparent pb-2 text-sm font-light text-[var(--silver)] outline-none placeholder:text-[var(--silver-faint)] focus:border-[rgba(240,189,131,0.4)]"
        />
      )}
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={5}
        placeholder={fmt(t.bodyPlaceholder, { name: petName })}
        className="soft-scroll max-h-[40svh] min-h-[8.5rem] w-full resize-y border-b border-[rgba(217,214,236,0.18)] bg-transparent pb-2 text-sm font-light leading-loose text-[var(--silver)] outline-none placeholder:text-[var(--silver-faint)] focus:border-[rgba(240,189,131,0.4)]"
      />
      <div className="flex items-center gap-4 self-end">
        {error && <span className="text-xs text-[var(--silver-dim)]">{error}</span>}
        <button
          type="button"
          onClick={submit}
          disabled={pending || !body.trim()}
          className="door-quiet text-sm disabled:opacity-30"
        >
          {pending ? t.pending : t.submit}
        </button>
      </div>
    </div>
  );
}
