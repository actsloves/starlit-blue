import { wagwa, eunneun, iga, eulreul, ia } from "./josa";

// 템플릿 보간: {name}·{star}·{n} 치환 + 한국어 조사 마커({와/과} 등) 처리.
// 조사 마커는 params.name에 붙는다고 가정(문자열당 이름 하나). 영어 템플릿엔 마커 없음.
export function fmt(template: string, params: Record<string, string | number> = {}): string {
  let out = template;
  const name = params.name != null ? String(params.name) : "";

  if (name) {
    out = out
      .replace(/\{와\/과\}/g, wagwa(name))
      .replace(/\{은\/는\}/g, eunneun(name))
      .replace(/\{이\/가\}/g, iga(name))
      .replace(/\{을\/를\}/g, eulreul(name))
      .replace(/\{아\/야\}/g, ia(name));
  } else {
    out = out.replace(/\{[가-힣]\/[가-힣]\}/g, "");
  }

  for (const [k, v] of Object.entries(params)) {
    out = out.replaceAll(`{${k}}`, String(v));
  }
  return out;
}
