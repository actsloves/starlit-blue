"use client";

import { createContext, useContext } from "react";
import type { Dict, Locale } from "@/lib/i18n";

// 클라이언트 컴포넌트가 사전/로케일에 접근하는 컨텍스트(레이아웃에서 주입).
const Ctx = createContext<{ dict: Dict; locale: Locale } | null>(null);

export function LocaleProvider({
  dict,
  locale,
  children,
}: {
  dict: Dict;
  locale: Locale;
  children: React.ReactNode;
}) {
  return <Ctx.Provider value={{ dict, locale }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used within LocaleProvider");
  return v;
}
