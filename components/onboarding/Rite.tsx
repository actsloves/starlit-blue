"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import type { RiteData, UIPlace } from "./types";
import { emptyRite } from "./types";
import { createMemorial } from "@/app/actions/memorial";
import { useI18n } from "../LocaleProvider";
import { fmt } from "@/lib/fmt";
import { BackLink, Prompt, StepShell } from "./ui";

import Step0Enter from "./steps/Step0Enter";
import Step1Name from "./steps/Step1Name";
import Step2Dates from "./steps/Step2Dates";
import Step3Photo from "./steps/Step3Photo";
import Step4Epitaph from "./steps/Step4Epitaph";
import Step5Scene from "./steps/Step5Scene";

// "이 자리로 모시기" 뒤 떨어지는 연출 없이 곧장 저장 → 메모리얼로.
const STEPS = [Step0Enter, Step1Name, Step2Dates, Step3Photo, Step4Epitaph, Step5Scene];
const FADE = 800;

export default function Rite({ places }: { places: UIPlace[] }) {
  const router = useRouter();
  const { dict } = useI18n();
  const [data, setData] = useState<RiteData>(emptyRite);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = useCallback((patch: Partial<RiteData>) => setData((d) => ({ ...d, ...patch })), []);

  const transition = useCallback((apply: () => void) => {
    setVisible(false);
    setTimeout(() => {
      apply();
      if (typeof window !== "undefined") window.scrollTo(0, 0);
      setVisible(true);
    }, FADE);
  }, []);

  const submit = useCallback(async () => {
    setSaving(true);
    setError(null);
    const fd = new FormData();
    fd.set("name", data.name);
    fd.set("birthDate", data.birthDate);
    fd.set("deathDate", data.deathDate);
    fd.set("epitaph", data.epitaph);
    fd.set("daysTogether", data.daysTogether);
    fd.set("placeId", data.placeId || places[0]?.id || "");
    if (data.photoFile) fd.set("photo", data.photoFile);
    if (data.placePhotoFile) fd.set("placePhoto", data.placePhotoFile);

    const res = await createMemorial(fd);
    if ("id" in res) {
      router.push(`/memorial/${res.id}`);
    } else {
      setSaving(false);
      setError(res.error);
    }
  }, [data, router]);

  const next = useCallback(() => {
    if (step >= STEPS.length - 1) {
      submit();
      return;
    }
    transition(() => setStep((s) => s + 1));
  }, [step, submit, transition]);

  const back = useCallback(() => {
    transition(() => {
      if (step === 0) router.push("/");
      else setStep((s) => s - 1);
    });
  }, [step, transition, router]);

  const Current = STEPS[step];

  if (saving) {
    return (
      <main className="relative min-h-[100svh] w-full">
        <StepShell>
          <Prompt className="rite-breathe">{fmt(dict.rite.saving, { name: data.name })}</Prompt>
        </StepShell>
      </main>
    );
  }

  return (
    <main className="relative min-h-[100svh] w-full">
      <BackLink onClick={back} />
      <div className="rite-stage" style={{ opacity: visible ? 1 : 0 }} aria-hidden={!visible}>
        <Current key={step} data={data} set={set} next={next} back={back} places={places} />
      </div>
      {error && (
        <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm text-[var(--silver-dim)]">{error}</p>
      )}
    </main>
  );
}
