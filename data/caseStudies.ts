import type { Localized } from "./types";

export type CaseStudy = {
  slug: string;
  title: Localized;
  status: Localized;
  result: Localized;
  who: Localized;
  built: Localized;
  decision: Localized;
  limit: Localized;
  stack: string[];
  liveUrl?: string;
  liveLabel?: Localized;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "chatbot",
    title: { en: "Chatbot", fa: "چت‌بات" },
    status: { en: "Live · updated December 2026", fa: "زنده · به‌روزرسانی دسامبر ۲۰۲۶" },
    result: {
      en: "Shoppers on a live audio store ask in Persian on the product page. Staff can take the thread. Orders are read, not changed.",
      fa: "خریداران یک فروشگاه صوتی زنده، روی صفحه محصول به فارسی می‌پرسند. کارکنان می‌توانند گفتگو را بردارند. سفارش خوانده می‌شود و تغییر نمی‌کند.",
    },
    who: {
      en: "A buyer on the product page, and the staff who answer when a person should take over.",
      fa: "خریدار روی صفحه محصول، و کارکنانی که وقتی باید انسان جواب بدهد گفتگو را برمی‌دارند.",
    },
    built: {
      en: "The widget, the Socket.IO service, the answer routing, and staff takeover. MySQL stores every turn. The catalog comes from the shop's WooCommerce.",
      fa: "ویجت، سرویس Socket.IO، مسیریابی جواب، و تحویل به کارکنان. MySQL هر نوبت را نگه می‌دارد. کاتالوگ از ووکامرس همان فروشگاه می‌آید.",
    },
    decision: {
      en: "The order tools only read that customer's order. They do not cancel, refund, or edit an account.",
      fa: "ابزارهای سفارش فقط سفارش همان مشتری را می‌خوانند. لغو، بازپرداخت، یا ویرایش حساب نمی‌کنند.",
    },
    limit: {
      en: "Spoken English is B1. Reading technical English is daily work.",
      fa: "انگلیسی گفتاری B1 است. خواندن انگلیسی فنی کار هر روز است.",
    },
    stack: ["Node.js", "Express", "Socket.IO", "MySQL", "React"],
    liveUrl: "https://chat.tehranspeaker.com/",
    liveLabel: { en: "Open the chat", fa: "باز کردن چت" },
  },
  {
    slug: "mytsapp",
    title: { en: "mytsapp", fa: "mytsapp" },
    status: { en: "Private · since January 2026", fa: "خصوصی · از ژانویه ۲۰۲۶" },
    result: {
      en: "Staff at one audio shop run the catalog, competitor prices, orders, and an in-store speaker demo from one desk. About 15 tools sit on one Go service.",
      fa: "کارکنان یک فروشگاه صوتی کاتالوگ، قیمت رقبا، سفارش و دموی اسپیکر داخل فروشگاه را از یک میز می‌گردانند. حدود ۱۵ ابزار روی یک سرویس Go است.",
    },
    who: {
      en: "The shop's staff. This desk is not a public product.",
      fa: "کارکنان فروشگاه. این میز محصول عمومی نیست.",
    },
    built: {
      en: "A React, Vite, and TypeScript desk, and a Go (Gin) service. The Audio Lab on the floor is a 10-band EQ, spatial effects, test tones, and a check of the speaker in front of the customer.",
      fa: "میز React و Vite و TypeScript، و سرویس Go (Gin). آزمایشگاه صدا در کف فروشگاه اکولایزر ۱۰ باند، افکت فضایی، سیگنال تست، و بررسی اسپیکر جلوی مشتری است.",
    },
    decision: {
      en: "Business records stay on the Django API. The Go service only mounts the tools, behind one token check.",
      fa: "رکوردهای کاری روی API جنگو می‌مانند. سرویس Go فقط ابزارها را سوار می‌کند، پشت یک بررسی توکن.",
    },
    limit: {
      en: "Still being built. Marketplace links run only when configured. AI writing of product descriptions is off.",
      fa: "هنوز در حال ساخت است. اتصال مارکت‌پلیس فقط وقتی تنظیم شده باشد کار می‌کند. نوشتن توضیح محصول با AI خاموش است.",
    },
    stack: ["Go", "Gin", "React", "TypeScript", "PostgreSQL", "Django"],
  },
  {
    slug: "gym",
    title: { en: "Gym desk", fa: "میز باشگاه" },
    status: { en: "Private · completed in 2025", fa: "خصوصی · تکمیل‌شده در ۲۰۲۵" },
    result: {
      en: "Members of a gym check in at the door with a fingerprint. The scan is handled in under 50ms.",
      fa: "اعضای یک باشگاه با اثر انگشت از در وارد می‌شوند. اسکن در کمتر از ۵۰ میلی‌ثانیه پردازش می‌شود.",
    },
    who: {
      en: "Members at the door, and the desk that runs members, equipment, and billing. Built for that company.",
      fa: "اعضا دم در، و میزی که اعضا، تجهیزات و صورت‌حساب را می‌گرداند. برای همان شرکت ساخته شده.",
    },
    built: {
      en: "The Electron and React desktop app, wired to the fingerprint scanner and the door hardware.",
      fa: "اپ دسکتاپ Electron و React، وصل به اسکنر اثر انگشت و سخت‌افزار در.",
    },
    decision: {
      en: "A teammate owned the Django API. This work is the desktop side.",
      fa: "API جنگو را یک هم‌تیمی داشت. این کار سمت دسکتاپ است.",
    },
    limit: {
      en: "No public demo. The app belongs to the company.",
      fa: "دموی عمومی ندارد. اپ مال شرکت است.",
    },
    stack: ["Electron", "React", "Redux", "React Query"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
