// 클라이언트/서버 공용 i18n 사전. 서버 전용 쿠키 읽기는 lib/locale-server.ts.
// 글로벌 서비스 → 기본 영어. 이름 보간/한국어 조사는 lib/fmt.ts의 fmt()가 처리.

export const locales = ["en", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
};

// 영어를 형태 기준으로 삼는다(기본). ko는 같은 키를 그대로 따른다.
const en = {
  common: { back: "Back", home: "Home", signIn: "Sign in", signOut: "Sign out", anon: "A quiet visitor", next: "Continue", skip: "Skip for now", close: "Close", soundOn: "Play music", soundOff: "Pause music" },
  nest: { title: "Your places", visit: "Visit" },
  meta: {
    siteName: "Blue Star",
    title: "Blue Star — Online Pet Memorial, a quiet place to remember them",
    titleTemplate: "%s · Blue Star",
    description:
      "A gentle online memorial for the pets we've lost. Make a lasting place for your companion — a photo, a few words — and return whenever you miss them.",
  },
  blog: {
    title: "Journal",
    intro: "On love, loss, and remembering.",
    empty: "No entries yet.",
    ctaBody: "When you're ready, you can make a quiet, lasting place for your companion — free.",
  },
  threshold: {
    titleL1: "When you miss them,",
    titleL2: "there's still somewhere to go.",
    subtitle: "A place of their own, for always.",
    primary: "Make a place for them",
  },
  rite: {
    s0: { line1: "We'll lay them to rest, together.", line2: "Take all the time you need.", start: "Begin when you're ready", whisper: "You can pause and go back anytime." },
    s1: { prompt: "What was their name?", placeholder: "Their name", next: "Continue" },
    s2: { prompt: "Your days with {name}.", born: "The day they were born", parted: "The day you said goodbye", orDays: "Or, if you're not sure — about how many days were you together?", daysUnit: "days", daysPlaceholder: "e.g. 600", next: "Continue", skip: "Skip for now" },
    s3: { prompt: "Show us {name}.", whisper: "One photo that's most them.", upload: "Add a photo", another: "Choose a different one", next: "Continue", later: "Add one later" },
    s4: { prompt: "A few words for {name}.", whisper: "A short line is enough.", placeholder: "e.g. Thank you for every good year by my side.", next: "Continue", skip: "Skip for now" },
    s5: { prompt: "This place will be {name}'s alone.", hint: "Choose the place that feels right.", confirm: "Lay them here", ownTitle: "Your own place", ownCaption: "A photo of a real place you remember.", ownGuide: "Or, if you buried them somewhere real — upload a photo of that place.", ownUpload: "Upload your own place", ownReplace: "Choose a different photo", backToPlaces: "Choose from our places" },
    s6: { settled: "Now {name} rests here.", cross: "Step through to meet them" },
    saving: "Preparing {name}'s place…",
  },
  memorial: {
    together: "{n} days together",
    addPhoto: "Add a photo",
    addingPhoto: "Adding…",
    shareHint: "Share this place with someone who loved them too.",
    copied: "Link copied.",
    noPhoto: "No photo yet",
    setMain: "Make cover",
    removePhoto: "Remove",
    confirmRemove: "Remove?",
    removing: "Removing…",
    guestbook: { heading: "Words for {name}", namePlaceholder: "Your name (optional)", bodyPlaceholder: "Say something to {name}…", submit: "Leave your words", pending: "Posting…" },
    comment: { open: "Reply", namePlaceholder: "Your name (optional)", bodyPlaceholder: "Write a reply", close: "Cancel", submit: "Post", pending: "…" },
  },
  enter: {
    title: "Come in",
    subtitle: "Sign in to keep your places safe, on any device.",
    gateTitle: "First, we'd like to know you",
    gateSubtitle: "A place is kept with you. Sign in so it stays yours — to tend, and to return to.",
    google: "Continue with Google",
    dev: "Continue as a test user",
    signedIn: "You're signed in.",
    back: "Back home",
    legalPre: "By continuing, you agree to our",
    terms: "Terms",
    legalAnd: "and",
    privacy: "Privacy Policy",
  },
  legal: {
    updated: "Last updated July 23, 2026",
    contact: "Questions? hello@starlit.blue",
    terms: {
      title: "Terms of Service",
      body: [
        "Blue Star (“we”) offers a quiet online space to remember companion animals. By using the service, you agree to these terms.",
        "The service is free for now. If paid features are ever added, their price and terms will be shown clearly before any purchase, and payments will be handled by a payment provider such as Stripe.",
        "You keep the rights to the words and photos you add. You’re responsible for having the right to share them, and for keeping what you post lawful and respectful.",
        "We may remove content or accounts that are unlawful, abusive, or harmful to others.",
        "The service is provided “as is,” without warranties. To the extent permitted by law, we aren’t liable for indirect or incidental damages.",
        "We may update these terms; continued use means you accept the changes.",
      ],
    },
    privacy: {
      title: "Privacy Policy",
      body: [
        "When you sign in with Google, we receive your name, email, and profile image to identify your account.",
        "We store the memorials, photos, and words you create so we can show them back to you and to the visitors you share links with.",
        "We don’t sell your personal information.",
        "You can ask us to delete your account and everything in it at any time.",
        "If payments are added later, card details are handled by the payment provider (e.g., Stripe), not stored by us directly.",
      ],
    },
  },
};

export type Dict = typeof en;

const ko: Dict = {
  common: { back: "돌아가기", home: "처음으로", signIn: "로그인", signOut: "로그아웃", anon: "이름 없는 방문객", next: "다음", skip: "건너뛰기", close: "닫기", soundOn: "음악 켜기", soundOff: "음악 끄기" },
  nest: { title: "내 아이들", visit: "방문하기" },
  meta: {
    siteName: "푸른 별",
    title: "푸른 별 — 반려동물 온라인 추모, 조용히 기억하는 자리",
    titleTemplate: "%s · 푸른 별",
    description:
      "떠나보낸 반려동물을 위한 조용한 온라인 추모 공간. 사진 한 장과 짧은 글로 그 아이만의 자리를 만들고, 보고 싶을 때 언제든 찾아오세요.",
  },
  blog: {
    title: "이야기",
    intro: "사랑과 상실, 그리고 기억에 대하여.",
    empty: "아직 글이 없어요.",
    ctaBody: "준비가 되면, 그 아이만의 조용한 자리를 만들 수 있어요 — 무료로.",
  },
  threshold: {
    titleL1: "보고 싶을 때,",
    titleL2: "언제든 갈 수 있도록.",
    subtitle: "반려동물이 잠든, 단 하나의 자리.",
    primary: "내 아이의 자리를 만들기",
  },
  rite: {
    s0: { line1: "그 아이를 함께 모셔드릴게요.", line2: "천천히 하셔도 돼요.", start: "천천히 시작하기", whisper: "언제든 멈추고, 돌아갈 수 있어요." },
    s1: { prompt: "그 아이의 이름은 무엇인가요?", placeholder: "이름", next: "다음" },
    s2: { prompt: "{name}{와/과} 함께한 날들이 궁금해요.", born: "태어난 날", parted: "떠난 날", orDays: "또는, 날짜를 모르시면 — 대략 며칠을 함께했나요?", daysUnit: "일", daysPlaceholder: "예) 600", next: "다음", skip: "건너뛰기" },
    s3: { prompt: "{name}의 모습을 보여주세요.", whisper: "가장 그 아이다운 사진 한 장이면 돼요.", upload: "사진 올리기", another: "다른 사진으로", next: "다음", later: "나중에 올리기" },
    s4: { prompt: "{name}의 자리에, 무엇을 새길까요?", whisper: "짧은 한마디면 충분해요.", placeholder: "예) 늘 곁에 있어줘서 고마워.", next: "다음", skip: "건너뛰기" },
    s5: { prompt: "이 자리는 오직 {name}의 자리가 됩니다.", hint: "마음이 머무는 자리를 골라주세요.", confirm: "이 자리로 모시기", ownTitle: "직접 올린 자리", ownCaption: "실제로 기억하는 장소의 사진.", ownGuide: "또는, 실제로 어딘가에 묻어주었다면 — 그곳의 사진을 올려도 돼요.", ownUpload: "내 장소 사진 올리기", ownReplace: "다른 사진으로", backToPlaces: "준비된 장소에서 고르기" },
    s6: { settled: "이제 {name}{이/가} 여기 머물러요.", cross: "문턱을 건너 만나기" },
    saving: "{name}의 자리를 마련하는 중이에요…",
  },
  memorial: {
    together: "{n}일을 함께했어요",
    addPhoto: "사진 더하기",
    addingPhoto: "올리는 중…",
    shareHint: "사랑하는 사람과 함께 찾아올 수 있어요.",
    copied: "링크를 복사했어요.",
    noPhoto: "사진 없음",
    setMain: "대표로",
    removePhoto: "삭제",
    confirmRemove: "지울까요?",
    removing: "삭제 중…",
    guestbook: { heading: "{name}에게 남기는 말", namePlaceholder: "이름 (선택)", bodyPlaceholder: "{name}에게 하고 싶은 말을 남겨주세요.", submit: "말 남기기", pending: "남기는 중…" },
    comment: { open: "댓글 달기", namePlaceholder: "이름 (선택)", bodyPlaceholder: "한마디 더하기", close: "닫기", submit: "남기기", pending: "…" },
  },
  enter: {
    title: "들어오기",
    subtitle: "어느 기기에서든 자리를 안전히 간직하려면 로그인하세요.",
    gateTitle: "먼저, 당신이 누구신지 알고 싶어요",
    gateSubtitle: "자리는 당신과 함께 지켜져요. 로그인하면 그 자리가 당신의 것으로 남아, 돌보고 다시 찾아올 수 있어요.",
    google: "구글로 계속하기",
    dev: "테스트 계정으로 계속",
    signedIn: "이미 로그인되어 있어요.",
    back: "처음으로",
    legalPre: "계속하면",
    terms: "이용약관",
    legalAnd: "및",
    privacy: "개인정보처리방침",
  },
  legal: {
    updated: "최종 수정일 2026년 7월 23일",
    contact: "문의: hello@starlit.blue",
    terms: {
      title: "이용약관",
      body: [
        "푸른 별(‘회사’)은 반려동물을 기억하는 조용한 온라인 공간을 제공합니다. 서비스를 이용하면 본 약관에 동의하는 것으로 봅니다.",
        "현재 서비스는 무료입니다. 이후 유료 기능이 도입될 경우, 결제 전에 가격과 조건을 명확히 안내하며, 결제는 Stripe 등 결제 대행사를 통해 처리됩니다.",
        "이용자가 올린 글과 사진의 권리는 이용자에게 있습니다. 이용자는 해당 콘텐츠를 공유할 권리가 있어야 하며, 콘텐츠가 적법하고 타인을 존중하는 것이어야 합니다.",
        "위법하거나, 타인을 모욕·침해하거나, 해를 끼치는 콘텐츠·계정은 삭제될 수 있습니다.",
        "서비스는 ‘있는 그대로’ 제공되며 별도의 보증은 없습니다. 법이 허용하는 범위에서, 회사는 간접적·부수적 손해에 대해 책임지지 않습니다.",
        "약관은 변경될 수 있으며, 변경 후 계속 이용하면 변경에 동의한 것으로 봅니다.",
      ],
    },
    privacy: {
      title: "개인정보처리방침",
      body: [
        "구글로 로그인하면, 계정 식별을 위해 이름·이메일·프로필 이미지를 전달받습니다.",
        "이용자가 만든 자리·사진·글은, 이용자와 이용자가 링크를 공유한 방문객에게 보여주기 위해 저장됩니다.",
        "회사는 이용자의 개인정보를 판매하지 않습니다.",
        "이용자는 언제든 계정과 그 안의 모든 내용을 삭제해달라고 요청할 수 있습니다.",
        "이후 결제가 추가되더라도, 카드 정보는 결제 대행사(예: Stripe)가 처리하며 회사가 직접 저장하지 않습니다.",
      ],
    },
  },
};

const dictionaries: Record<Locale, Dict> = { en, ko };

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
