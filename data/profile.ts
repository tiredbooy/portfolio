import { Mail, Phone, MapPin, Clock } from "lucide-react";
import {
  RiGithubLine,
  RiLinkedinBoxLine,
  RiWhatsappLine,
  RiTwitterXLine,
} from "react-icons/ri";
import type { ContactChannel, Localized, SocialLink } from "./types";

export const profile = {
  name: { en: "Mahdi Kazemi", fa: "مهدی کاظمی" } as Localized,
  role: { en: "Full-Stack Developer", fa: "توسعه‌دهنده فول‌استک" } as Localized,

  /** Rotating lines for the hero typewriter. */
  roles: [
    { en: "Full-Stack Developer", fa: "توسعه‌دهنده فول‌استک" },
    { en: "Store chatbot, live", fa: "چت‌بات فروشگاه، زنده" },
    { en: "Shop desks — React and Go", fa: "میز فروشگاه — React و Go" },
    { en: "Frontend — React & Next.js", fa: "فرانت‌اند — React و Next.js" },
    { en: "Ships faster with agentic AI", fa: "تحویل سریع‌تر با AI عامل‌محور" },
  ] as Localized[],

  /** Short, human intro under the title. */
  tagline: {
    en: "I built the live chat on an audio store. A shopper asks in Persian on the product page, staff can take the thread, and orders are read, not changed. For two companies I also built a private shop desk, about 15 Go tools, and a gym door that checks a fingerprint in under 50ms. I work from Tehran and take remote work.",
    fa: "چت زنده یک فروشگاه صوتی را ساختم. خریدار روی صفحه محصول به فارسی می‌پرسد، کارکنان می‌توانند گفتگو را بردارند، و سفارش خوانده می‌شود نه اینکه تغییر کند. برای دو شرکت هم یک میز خصوصی فروشگاه با حدود ۱۵ ابزار Go، و در یک باشگاه که اثر انگشت را در کمتر از ۵۰ میلی‌ثانیه چک می‌کند، ساختم. از تهران کار می‌کنم و دورکاری می‌گیرم.",
  } as Localized,

  /** A couple of quick stats for the hero / about. */
  stats: [
    { value: "3+", label: { en: "Years building", fa: "سال ساختن" } },
    { value: "5", label: { en: "Live products", fa: "محصول زنده" } },
  ] as { value: string; label: Localized }[],

  email: "mahdykazemyo1i2@gmail.com",
  phone: "0900 158 3000",
  phoneHref: "tel:+989001583000",
  location: { en: "Tehran, Iran · Remote-friendly", fa: "تهران، ایران · دورکاری" } as Localized,
  resumeUrl: "/resume.pdf",
  resumePage: "/resume",

  github: "https://github.com/tiredbooy",
  linkedin: "https://www.linkedin.com/in/tiredboy",

  availability: {
    badge: { en: "Available for work", fa: "آماده همکاری" } as Localized,
    description: {
      en: "Open to a full-stack role, a freelance build, or a collaboration. Best fit: a shop, a booking desk, or a support chat.",
      fa: "آماده نقش فول‌استک، ساخت فریلنس، یا همکاری. بهترین جور: فروشگاه، میز رزرو، یا چت پشتیبانی.",
    } as Localized,
    callToAction: {
      en: "Say who uses it, what they need to do, and which system it must talk to.",
      fa: "بگو چه کسی استفاده می‌کند، چه کاری باید بکند، و به کدام سیستم باید وصل شود.",
    } as Localized,
  },
};

export const socialLinks: SocialLink[] = [
  { name: "GitHub", icon: RiGithubLine, href: "https://github.com/tiredbooy" },
  { name: "LinkedIn", icon: RiLinkedinBoxLine, href: "https://www.linkedin.com/in/tiredboy" },
  {
    name: "WhatsApp",
    icon: RiWhatsappLine,
    href: "https://api.whatsapp.com/send/?phone=%2B989001583000&text&type=phone_number&app_absent=0",
  },
  { name: "Email", icon: Mail, href: "mailto:mahdykazemyo1i2@gmail.com" },
];

export const contactChannels: ContactChannel[] = [
  {
    icon: Mail,
    title: { en: "Email", fa: "ایمیل" },
    value: "mahdykazemyo1i2@gmail.com",
    description: { en: "Best for anything detailed", fa: "بهترین راه برای موضوعات مفصل" },
    href: "mailto:mahdykazemyo1i2@gmail.com",
    accent: "text-primary",
  },
  {
    icon: RiWhatsappLine,
    title: { en: "WhatsApp", fa: "واتساپ" },
    value: "0900 158 3000",
    description: { en: "Quick questions, fast replies", fa: "سوال‌های سریع، پاسخ سریع" },
    href: "https://api.whatsapp.com/send/?phone=%2B989001583000&text&type=phone_number&app_absent=0",
    accent: "text-success",
  },
  {
    icon: Phone,
    title: { en: "Phone", fa: "تلفن" },
    value: "0900 158 3000",
    description: { en: "Same number as WhatsApp", fa: "همان شماره واتساپ" },
    href: "tel:+989001583000",
    accent: "text-secondary",
  },
  {
    icon: MapPin,
    title: { en: "Location", fa: "موقعیت" },
    value: "Tehran, Iran",
    description: { en: "Available for remote work", fa: "آماده برای دورکاری" },
    accent: "text-accent",
  },
  {
    icon: Clock,
    title: { en: "Response time", fa: "زمان پاسخ" },
    value: "< 24h",
    description: { en: "I don't leave people hanging", fa: "کسی را معطل نمی‌گذارم" },
    accent: "text-warning",
  },
];

export const contactSocials: SocialLink[] = [
  { name: "GitHub", icon: RiGithubLine, href: "https://github.com/tiredbooy" },
  { name: "LinkedIn", icon: RiLinkedinBoxLine, href: "https://www.linkedin.com/in/tiredboy" },
  { name: "Twitter", icon: RiTwitterXLine, href: "https://twitter.com/tiredboy" },
];
