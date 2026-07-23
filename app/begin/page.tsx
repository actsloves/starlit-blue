import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getLocale } from "@/lib/locale-server";
import { getActivePlaces } from "@/lib/places";
import Rite from "@/components/onboarding/Rite";

// 첫 안치 의식. 자리를 만들려면 먼저 로그인(누구신지 확인) — 아니면 /enter로.
export default async function Begin() {
  const session = await auth();
  if (!session?.user) redirect("/enter?next=/begin");

  const places = await getActivePlaces(await getLocale());
  return <Rite places={places} />;
}
