import { customAlphabet, nanoid } from "nanoid";

// 혼동되는 글자(0/o, 1/l/i) 제외 — 공유 링크에 쓰이므로 읽기 쉽게.
const memAlphabet = "23456789abcdefghjkmnpqrstuvwxyz";
const memId = customAlphabet(memAlphabet, 10);

export const newMemorialId = (): string => memId();
export const newOwnerToken = (): string => nanoid(32);
