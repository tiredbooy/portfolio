import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Vazirmatn } from "next/font/google";
import Resume from "../_components/Resume";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const fa = locale === "fa";
  return {
    title: fa ? "رزومه مهدی کاظمی" : "Mahdi Kazemi — résumé",
    description: fa
      ? "چت زنده فروشگاه، میز خصوصی mytsapp، و میز باشگاه."
      : "Live store chatbot, a private shop desk, and a private gym door.",
  };
}

export default async function Page() {
  const locale = await getLocale();
  const fa = locale === "fa";

  return (
    <div dir={fa ? "rtl" : "ltr"} className={fa ? `w-full ${vazirmatn.className}` : "w-full"}>
      <Resume />
    </div>
  );
}
