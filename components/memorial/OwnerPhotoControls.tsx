"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setMainPhoto, deletePhoto } from "@/app/actions/memorial";
import { useI18n } from "../LocaleProvider";

// 소유자 전용 사진 조작 — 대표로 지정 / 삭제(한 번 더 눌러 확인).
export default function OwnerPhotoControls({
  memorialId,
  photoId,
  isMain,
}: {
  memorialId: string;
  photoId: string;
  isMain: boolean;
}) {
  const t = useI18n().dict.memorial;
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);
  const router = useRouter();

  const call = (action: (fd: FormData) => Promise<{ ok: true } | { error: string }>) => {
    const fd = new FormData();
    fd.set("memorialId", memorialId);
    fd.set("photoId", photoId);
    start(async () => {
      await action(fd);
      router.refresh();
    });
  };

  return (
    <div className="mt-1.5 flex items-center justify-center gap-3 text-[11px] tracking-wide text-[var(--silver-faint)]">
      {!isMain && (
        <button
          type="button"
          disabled={pending}
          onClick={() => call(setMainPhoto)}
          className="transition-colors duration-300 hover:text-[var(--amber-soft)] disabled:opacity-40"
        >
          {t.setMain}
        </button>
      )}
      {confirm ? (
        <span className="flex items-center gap-2">
          <button
            type="button"
            disabled={pending}
            onClick={() => call(deletePhoto)}
            className="text-[var(--amber-soft)] transition-colors duration-300 hover:text-[var(--amber)] disabled:opacity-40"
          >
            {pending ? t.removing : t.confirmRemove}
          </button>
          <button type="button" onClick={() => setConfirm(false)} aria-label="cancel" className="hover:text-[var(--silver-dim)]">
            ×
          </button>
        </span>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => setConfirm(true)}
          className="transition-colors duration-300 hover:text-[var(--silver-dim)] disabled:opacity-40"
        >
          {t.removePhoto}
        </button>
      )}
    </div>
  );
}
