import { cookies } from "next/headers";
import { locales, defaultLocale, type Locale } from "./i18n";

// 쿠키에서 로케일을 읽는다(localStorage 미사용). 없으면 기본값.
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get("locale")?.value;
  return locales.includes(value as Locale) ? (value as Locale) : defaultLocale;
}
