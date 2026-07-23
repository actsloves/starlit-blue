import { db } from "./db";
import type { Locale } from "./i18n";
import type { UIPlace } from "@/components/onboarding/types";

type PlaceRow = {
  id: string;
  slug: string;
  image: string;
  titleEn: string;
  titleKo: string;
  descEn: string;
  descKo: string;
};

// 로케일 반영 + 빈 값 폴백(반대 언어 → 아니면 slug).
export function localizePlace(p: PlaceRow, locale: Locale): UIPlace {
  const ko = locale === "ko";
  const title = (ko ? p.titleKo : p.titleEn) || (ko ? p.titleEn : p.titleKo) || p.slug;
  const caption = (ko ? p.descKo : p.descEn) || (ko ? p.descEn : p.descKo) || "";
  return { id: p.id, slug: p.slug, image: p.image, title, caption };
}

export async function getActivePlaces(locale: Locale): Promise<UIPlace[]> {
  const rows = await db.place.findMany({ where: { active: true }, orderBy: { order: "asc" } });
  return rows.map((p) => localizePlace(p, locale));
}
