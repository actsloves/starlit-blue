"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addPhoto } from "@/app/actions/memorial";
import { useI18n } from "../LocaleProvider";

// 소유자만: 메모리얼에 사진 더하기.
export default function AddPhoto({ memorialId }: { memorialId: string }) {
  const t = useI18n().dict.memorial;
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.set("memorialId", memorialId);
    fd.set("photo", file);
    setError(null);
    start(async () => {
      const res = await addPhoto(fd);
      if ("ok" in res) router.refresh();
      else setError(res.error);
      if (fileRef.current) fileRef.current.value = "";
    });
  };

  return (
    <>
      <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={pending}
        className="door-quiet text-sm disabled:opacity-40"
      >
        {pending ? t.addingPhoto : t.addPhoto}
      </button>
      {error && <span className="ml-3 text-xs text-[var(--silver-dim)]">{error}</span>}
    </>
  );
}
