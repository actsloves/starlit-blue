// 첫 안치 의식의 진행 데이터. 저장 전까지 메모리에만(브라우저 스토리지 미사용).
// 자리 = 장소(Place, DB). 캐러셀은 /begin이 전달한 places로 고른다.

// 클라이언트로 전달되는 장소(로케일 반영). db 타입과 분리(클라 안전).
export type UIPlace = {
  id: string;
  slug: string;
  image: string;
  title: string;
  caption: string;
};

export type RiteData = {
  name: string;
  birthDate: string; // 태어난 날 (선택, yyyy-mm-dd)
  deathDate: string; // 떠난 날 (선택)
  daysTogether: string; // 날짜 대신 대략 함께한 날수(선택)
  photoFile: File | null; // 제출용 실제 파일
  photoPreview: string | null; // 미리보기 dataURL
  epitaph: string; // 비석 문구
  placeId: string; // 고른 장소 id ("custom"이면 직접 올린 사진)
  placePhotoFile: File | null; // 직접 올린 실제 장소 사진
  placePhotoPreview: string | null;
};

export const CUSTOM_PLACE = "custom";

export const emptyRite: RiteData = {
  name: "",
  birthDate: "",
  deathDate: "",
  photoFile: null,
  photoPreview: null,
  epitaph: "",
  daysTogether: "",
  placeId: "",
  placePhotoFile: null,
  placePhotoPreview: null,
};

export type StepProps = {
  data: RiteData;
  set: (patch: Partial<RiteData>) => void;
  next: () => void;
  back: () => void;
  places: UIPlace[];
};
