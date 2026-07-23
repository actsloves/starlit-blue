import { redirect } from "next/navigation";

// 거닐기(별밭)는 제거됨 → 문턱으로.
export default function Wander() {
  redirect("/");
}
