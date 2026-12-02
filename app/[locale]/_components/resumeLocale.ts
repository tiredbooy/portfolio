import { getLocale } from "next-intl/server";
import type { Localized } from "@/data/types";

export async function resumeLocale() {
  const locale = await getLocale();
  const fa = locale === "fa";
  const t = (value: Localized) => (fa ? value.fa : value.en);
  return { fa, t };
}
