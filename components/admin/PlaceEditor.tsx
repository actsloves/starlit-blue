"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updatePlace } from "@/app/actions/place";

export type AdminPlace = {
  id: string;
  slug: string;
  image: string;
  titleEn: string;
  titleKo: string;
  descEn: string;
  descKo: string;
  order: number;
  active: boolean;
};

const input = "w-full rounded border border-white/15 bg-black/30 px-2.5 py-1.5 text-sm text-white/90 outline-none focus:border-amber-400/50";

export default function PlaceEditor({ place }: { place: AdminPlace }) {
  const [f, setF] = useState(place);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const save = () => {
    setSaved(false);
    const fd = new FormData();
    fd.set("id", f.id);
    fd.set("titleEn", f.titleEn);
    fd.set("titleKo", f.titleKo);
    fd.set("descEn", f.descEn);
    fd.set("descKo", f.descKo);
    fd.set("order", String(f.order));
    if (f.active) fd.set("active", "on");
    start(async () => {
      const res = await updatePlace(fd);
      if ("ok" in res) {
        setSaved(true);
        router.refresh();
        setTimeout(() => setSaved(false), 2000);
      }
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:flex-row">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded sm:w-72">
        <Image src={f.image} alt={f.slug} fill sizes="288px" className="object-cover" />
        {!f.active && <div className="absolute inset-0 bg-black/60" />}
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between text-xs text-white/40">
          <span className="font-mono">{f.slug}</span>
          <label className="flex items-center gap-1.5 text-white/60">
            <input type="checkbox" checked={f.active} onChange={(e) => setF({ ...f, active: e.target.checked })} />
            active
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-xs text-white/45">Title (EN)</span>
            <input className={input} value={f.titleEn} onChange={(e) => setF({ ...f, titleEn: e.target.value })} placeholder="Name this place" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-white/45">타이틀 (KO)</span>
            <input className={input} value={f.titleKo} onChange={(e) => setF({ ...f, titleKo: e.target.value })} placeholder="이 장소의 이름" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-white/45">Caption (EN)</span>
            <textarea className={input} rows={2} value={f.descEn} onChange={(e) => setF({ ...f, descEn: e.target.value })} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-white/45">내용 (KO)</span>
            <textarea className={input} rows={2} value={f.descKo} onChange={(e) => setF({ ...f, descKo: e.target.value })} />
          </label>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-white/45">
            order
            <input type="number" className={`${input} w-20`} value={f.order} onChange={(e) => setF({ ...f, order: Number(e.target.value) })} />
          </label>
          <button
            type="button"
            onClick={save}
            disabled={pending}
            className="ml-auto rounded bg-amber-400/90 px-4 py-1.5 text-sm font-medium text-black transition hover:bg-amber-300 disabled:opacity-50"
          >
            {pending ? "저장 중…" : saved ? "저장됨 ✓" : "저장"}
          </button>
        </div>
      </div>
    </div>
  );
}
