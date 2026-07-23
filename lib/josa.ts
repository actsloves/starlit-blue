// 한국어 조사 도우미 — 받침 유무에 따라 알맞은 조사를 고른다.
// 카피에서 {name} 뒤 조사가 어색하지 않도록(별이는/콩은, 별이를/콩을 …).

function hasBatchim(word: string): boolean {
  if (!word) return false;
  const code = word.charCodeAt(word.length - 1);
  // 한글 음절 영역이 아니면(영문 이름 등) 받침 없음으로 간주(프로토타입 기본값).
  if (code < 0xac00 || code > 0xd7a3) return false;
  return (code - 0xac00) % 28 !== 0;
}

function pick(word: string, withBatchim: string, withoutBatchim: string): string {
  return hasBatchim(word) ? withBatchim : withoutBatchim;
}

export const eunneun = (w: string) => pick(w, "은", "는"); // 은/는
export const iga = (w: string) => pick(w, "이", "가"); // 이/가
export const eulreul = (w: string) => pick(w, "을", "를"); // 을/를
export const wagwa = (w: string) => pick(w, "과", "와"); // 과/와
export const euro = (w: string) => pick(w, "으로", "로"); // 으로/로
export const ia = (w: string) => pick(w, "아", "야"); // 아/야 (부름)
