import type { Experience, Localized, LocalizedList } from "./types";

export const resumeLabels = {
  about: { en: "About", fa: "درباره" },
  skills: { en: "Skills", fa: "مهارت‌ها" },
  experience: { en: "Work", fa: "کار" },
  did: { en: "What I did", fa: "چه کردم" },
  result: { en: "Result", fa: "نتیجه" },
  projects: { en: "Selected work", fa: "کارهای انتخابی" },
  practice: { en: "Practice", fa: "تمرین" },
  education: { en: "Education", fa: "تحصیلات" },
  languages: { en: "Languages", fa: "زبان‌ها" },
  caseStudy: { en: "Case study", fa: "شرح کار" },
} as const satisfies Record<string, Localized>;

export const resumeAbout: { paragraphs: Localized[]; badges: Localized[] } = {
  paragraphs: [
    {
      en: "I built the live chat on an audio store. A shopper asks in Persian on the product page, staff can take the thread, and orders are read, not changed. Updated December 2026.",
      fa: "چت زنده یک فروشگاه صوتی را ساختم. خریدار روی صفحه محصول به فارسی می‌پرسد، کارکنان می‌توانند گفتگو را بردارند، و سفارش خوانده می‌شود نه اینکه عوض شود. به‌روزرسانی دسامبر ۲۰۲۶.",
    },
    {
      en: "Two other systems are private builds for companies. mytsapp is a shop desk with about 15 tools on one Go service, in use since January 2026 and still being built. A gym desk checks a fingerprint at the door in under 50ms. That one was completed in 2025. A teammate owned its Django API.",
      fa: "دو سیستم دیگر ساخت خصوصی برای شرکت‌هاست. mytsapp میز فروشگاه است با حدود ۱۵ ابزار روی یک سرویس Go، از بهمن ۱۴۰۴ در حال استفاده و هنوز ناتمام. میز یک باشگاه اثر انگشت را دم در در کمتر از ۵۰ میلی‌ثانیه چک می‌کند و در ۱۴۰۴ تمام شد. API جنگو را یک هم‌تیمی داشت.",
    },
    {
      en: "I code with agentic AI and use it to ship faster, without lowering the quality of the product. I work from Tehran and take remote work. Spoken English is B1. I read technical English every day.",
      fa: "با AI عامل‌محور کد می‌نویسم و سریع‌تر تحویل می‌دهم، بدون اینکه کیفیت محصول پایین بیاید. از تهران کار می‌کنم و دورکاری می‌گیرم. انگلیسی گفتاری B1 است. انگلیسی فنی را هر روز می‌خوانم.",
    },
  ],
  badges: [
    { en: "Open to work", fa: "آماده کار" },
    { en: "Remote", fa: "دورکاری" },
    { en: "Tehran", fa: "تهران" },
  ],
};

export const experiences: Experience[] = [
  {
    role: { en: "Full-stack developer", fa: "توسعه‌دهنده فول‌استک" },
    company: { en: "Chatbot", fa: "چت‌بات" },
    duration: { en: "2026 — present", fa: "۱۴۰۵ — اکنون" },
    type: { en: "Live product", fa: "محصول زنده" },
    href: "/work/chatbot",
    responsibilities: {
      en: [
        "Put the widget on the store, including the product page the shopper is viewing",
        "Ran each turn in real time with Socket.IO and stored it in MySQL",
        "Returned one Persian reply: product facts, a recommendation, technical help, or that customer's order",
        "Let staff take the thread and kept the bot quiet until they handed it back",
      ],
      fa: [
        "ویجت را روی فروشگاه گذاشتم، از جمله صفحه کالایی که خریدار می‌بیند",
        "هر نوبت را با Socket.IO لحظه‌ای گرداندم و در MySQL ذخیره کردم",
        "یک جواب فارسی برگرداندم: مشخصات کالا، پیشنهاد، راهنمای فنی، یا سفارش خود مشتری",
        "کارکنان می‌توانند گفتگو را بردارند و ربات تا پس دادن گفتگو ساکت می‌ماند",
      ],
    },
    achievements: {
      en: ["Updated December 2026", "Orders are read, not changed"],
      fa: ["به‌روزرسانی دسامبر ۲۰۲۶", "سفارش خوانده می‌شود و عوض نمی‌شود"],
    },
  },
  {
    role: { en: "Full-stack developer", fa: "توسعه‌دهنده فول‌استک" },
    company: { en: "mytsapp", fa: "mytsapp" },
    duration: { en: "January 2026 — present", fa: "بهمن ۱۴۰۴ — اکنون" },
    type: { en: "Private", fa: "خصوصی" },
    href: "/work/mytsapp",
    responsibilities: {
      en: [
        "Built the React and TypeScript desk for catalog, competitor prices, orders, and stock",
        "Mounted about 15 tools on one Go service, behind one token check",
        "Built the in-store Audio Lab: a 10-band EQ, spatial effects, and test tones",
        "Left the business records on the company's Django API",
      ],
      fa: [
        "میز React و TypeScript را برای کاتالوگ، قیمت رقبا، سفارش و موجودی ساختم",
        "حدود ۱۵ ابزار را روی یک سرویس Go سوار کردم، پشت یک بررسی توکن",
        "آزمایشگاه صدای داخل فروشگاه را ساختم: اکولایزر ۱۰ باند، افکت فضایی و سیگنال تست",
        "رکوردهای کاری را روی API جنگوی شرکت گذاشتم",
      ],
    },
    achievements: {
      en: ["In use since January 2026", "Still being built"],
      fa: ["از بهمن ۱۴۰۴ در حال استفاده", "هنوز ناتمام"],
    },
  },
  {
    role: { en: "Desktop developer", fa: "توسعه‌دهنده دسکتاپ" },
    company: { en: "Gym desk", fa: "میز باشگاه" },
    duration: { en: "2024 — 2025", fa: "۱۴۰۳ — ۱۴۰۴" },
    type: { en: "Private", fa: "خصوصی" },
    href: "/work/gym",
    responsibilities: {
      en: [
        "Built the Electron and React desk and wired it to the fingerprint scanner and the door",
        "Kept scan handling under 50ms",
        "Put members, equipment, and billing on that desk",
        "Worked against a Django API a teammate owned",
      ],
      fa: [
        "میز Electron و React را ساختم و به اسکنر اثر انگشت و در وصل کردم",
        "پردازش اسکن را زیر ۵۰ میلی‌ثانیه نگه داشتم",
        "اعضا، تجهیزات و صورت‌حساب را روی همان میز گذاشتم",
        "با API جنگویی کار کردم که یک هم‌تیمی صاحبش بود",
      ],
    },
    achievements: {
      en: ["Completed in 2025", "Private build for the company"],
      fa: ["تمام‌شده در ۱۴۰۴", "ساخت خصوصی برای شرکت"],
    },
  },
  {
    role: { en: "Frontend developer", fa: "توسعه‌دهنده فرانت‌اند" },
    company: { en: "Allmaxsport", fa: "آل‌مکس" },
    duration: { en: "2025", fa: "۱۴۰۴" },
    type: { en: "Team", fa: "تیمی" },
    responsibilities: {
      en: [
        "Built the storefront in React: filter, search, and reviews",
        "Connected that interface to a Django and Postgres API",
      ],
      fa: [
        "ویترین را با React ساختم: فیلتر، جستجو و نظرها",
        "همان رابط را به API جنگو و Postgres وصل کردم",
      ],
    },
    achievements: {
      en: ["A teammate owned the API", "Not a result I point to"],
      fa: ["API را یک هم‌تیمی داشت", "نتیجه‌ای که به آن اشاره می‌کنم نیست"],
    },
  },
];

export const education = {
  diploma: {
    title: { en: "Computer diploma", fa: "دیپلم کامپیوتر" },
    subtitle: { en: "Secondary school", fa: "دوره متوسطه" },
  },
  selfTaught: {
    title: { en: "Self-taught", fa: "خودآموز" },
    points: {
      en: ["React, Next.js, and Go from courses and the official docs. The proof is the work above."],
      fa: ["React و Next.js و Go را از دوره و مستند رسمی یاد گرفتم. شاهدش کار بالاست."],
    } as LocalizedList,
    platforms: ["Udemy", "Sabzlearn", "Official docs"],
  },
};

export const languages = [
  {
    name: { en: "Persian", fa: "فارسی" },
    level: { en: "Native", fa: "زبان مادری" },
    score: 5,
    native: true,
  },
  {
    name: { en: "English", fa: "English" },
    level: { en: "Intermediate · B1", fa: "متوسط · B1" },
    native: false,
    skills: [
      { label: { en: "Reading", fa: "خواندن" }, score: 3, max: 4 },
      { label: { en: "Writing", fa: "نوشتن" }, score: 2, max: 4 },
      { label: { en: "Speaking", fa: "مکالمه" }, score: 2, max: 4 },
    ],
    note: {
      en: "I read technical English every day. Speaking is the weaker side.",
      fa: "انگلیسی فنی را هر روز می‌خوانم. مکالمه سمت ضعیف‌تر است.",
    } as Localized,
  },
];
