import type { Experience, Localized, LocalizedList } from "./types";

/**
 * Resume content. The résumé page renders in Persian (RTL), so the Persian
 * fields are what show there — but everything is bilingual so it can flip later.
 */

export const resumeAbout: { paragraphs: Localized[]; badges: Localized[] } = {
  paragraphs: [
    {
      en: "Full-stack developer with 3+ years shipping products people use. Strongest on React, Next.js, and TypeScript. Also shipping Go, Node.js, and Django services, with PostgreSQL, MySQL, MongoDB, and Redis behind them.",
      fa: "توسعه‌دهنده فول‌استک با بیش از سه سال تحویل محصولی که آدم‌ها استفاده می‌کنند. قوی‌ترین نقطه‌ام React، Next.js و TypeScript است. سرویس Go، Node.js و Django را هم تحویل می‌دهم، با PostgreSQL، MySQL، MongoDB و Redis پشت آن‌ها.",
    },
    {
      en: "The record is three builds. Chatbot is live on an audio store: a shopper asks in Persian on the product page, staff can take the thread, and orders are read, not changed. mytsapp is a private desk for that company, still being built: a React and TypeScript app and a Go service with about 15 tools. The gym app is a private desktop for another company: fingerprint check-in at the door, handled in under 50ms. A teammate owned that Django API.",
      fa: "سابقه سه ساخت است. چت‌بات روی یک فروشگاه صوتی زنده است: خریدار روی صفحه محصول به فارسی می‌پرسد، کارکنان می‌توانند گفتگو را بردارند، و سفارش خوانده می‌شود و تغییر نمی‌کند. mytsapp میز خصوصی همان شرکت است و هنوز ساخته می‌شود: اپ React و TypeScript و سرویس Go با حدود ۱۵ ابزار. اپ باشگاه دسکتاپ خصوصی برای شرکت دیگری است: ورود با اثر انگشت دم در، در کمتر از ۵۰ میلی‌ثانیه. API جنگو را یک هم‌تیمی داشت.",
    },
    {
      en: "Self-taught. I read technical English every day (B1: reading is ahead of speaking). I use AI tools while I build. The thing I hand over is the working product, with the limits written on the card.",
      fa: "خودآموزم. انگلیسی فنی را هر روز می‌خوانم (B1: خواندن از حرف زدن جلوتر است). هنگام ساختن از ابزار AI استفاده می‌کنم. چیزی که تحویل می‌دهم محصول کارکننده است، با محدودیت‌هایی که روی کارت نوشته شده.",
    },
  ],
  badges: [
    { en: "Available now", fa: "آماده همکاری فوری" },
    { en: "Remote / on-site", fa: "دورکاری / حضوری" },
    { en: "Full-time / part-time", fa: "تمام‌وقت / پاره‌وقت" },
  ],
};

export const experiences: Experience[] = [
  {
    role: { en: "Full-Stack Developer", fa: "توسعه‌دهنده فول‌استک" },
    company: { en: "Chatbot — store assistant", fa: "چت‌بات — دستیار فروشگاه" },
    duration: { en: "2026 — Present", fa: "۱۴۰۴ - اکنون" },
    type: { en: "Remote", fa: "دورکاری" },
    responsibilities: {
      en: [
        "Embedded the chat widget on the live store, including the product page the shopper is on",
        "Ran conversations in real time with Socket.IO and stored every turn in MySQL",
        "Routed each question to product facts, a recommendation, technical help, or order and store policy",
        "Kept order tools read-only: the bot can say where an order is, and cannot change it",
        "Let staff take a thread, and kept the bot quiet until they hand it back",
      ],
      fa: [
        "ویجت چت را روی فروشگاه زنده گذاشتم، از جمله صفحه کالایی که خریدار روی آن است",
        "گفتگو را با Socket.IO لحظه‌ای گرداندم و هر نوبت را در MySQL ذخیره کردم",
        "هر سؤال را به مشخصات کالا، پیشنهاد، راهنمای فنی، یا سفارش و قوانین فروشگاه رساندم",
        "ابزار سفارش را فقط خواندنی نگه داشتم: ربات جای سفارش را می‌گوید و نمی‌تواند تغییرش دهد",
        "کارکنان می‌توانند گفتگو را بردارند و ربات تا پس دادن گفتگو ساکت می‌ماند",
      ],
    },
    achievements: {
      en: ["Live on the store", "Human handoff without losing the thread"],
      fa: ["زنده روی فروشگاه", "تحویل به انسان بدون گم شدن گفتگو"],
    },
  },
  {
    role: { en: "Full-Stack Developer", fa: "توسعه‌دهنده فول‌استک" },
    company: { en: "mytsapp — shop desk", fa: "mytsapp — میز فروشگاه" },
    duration: { en: "2026 — Present", fa: "۱۴۰۴ - اکنون" },
    type: { en: "Remote", fa: "دورکاری" },
    responsibilities: {
      en: [
        "Building a Go (Gin) backend that mounts ~15 independent tools behind a single token-auth boundary",
        "Developing the React + Vite + TypeScript dashboard with TanStack Query and live SSE notifications",
        "Designing the in-store Audio Lab on the Web Audio API — EQ, spatial effects, test signals, device detection",
        "Connecting the desk to the Django API and Postgres records for catalog, sales, and stock",
      ],
      fa: [
        "ساخت بک‌اند Go (Gin) که حدود ۱۵ ابزار مستقل را پشت یک لایه احراز توکنی سوار می‌کند",
        "توسعه داشبورد React + Vite + TypeScript با TanStack Query و اعلان‌های زنده SSE",
        "طراحی آزمایشگاه صدای درون‌فروشگاهی روی Web Audio API — اکولایزر، افکت فضایی، سیگنال تست، تشخیص دستگاه",
        "وصل کردن میز به API جنگو و رکوردهای Postgres برای کاتالوگ، فروش و موجودی",
      ],
    },
    achievements: {
      en: ["About 15 tools on the Go service", "Desk in use, still in progress"],
      fa: ["حدود ۱۵ ابزار روی سرویس Go", "میز در حال استفاده، هنوز ناتمام"],
    },
  },
  {
    role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
    company: { en: "Gym Management System (Team)", fa: "سیستم مدیریت باشگاه (تیمی)" },
    duration: { en: "2024 — 2025", fa: "۱۴۰۳ - ۱۴۰۴" },
    type: { en: "Remote", fa: "دورکاری" },
    responsibilities: {
      en: [
        "Designed and built a desktop app with Electron.js and React",
        "Integrated fingerprint scanners and access-control hardware",
        "Managed state with Redux and React Query for a fast, busy UI",
        "Worked with the backend developer on API integration (Django)",
      ],
      fa: [
        "طراحی و توسعه اپلیکیشن دسکتاپ با Electron.js و React",
        "یکپارچه‌سازی اسکنر اثر انگشت و سخت‌افزار کنترل تردد",
        "مدیریت state با Redux و React Query برای رابطی سریع و پرکار",
        "همکاری با توسعه‌دهنده بک‌اند برای یکپارچه‌سازی API (Django)",
      ],
    },
    achievements: {
      en: ["Fingerprint scan handling under 50ms", "Real-time monitoring system"],
      fa: ["پردازش اسکن اثر انگشت زیر ۵۰ میلی‌ثانیه", "سیستم نظارت لحظه‌ای"],
    },
  },
  {
    role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
    company: { en: "Allmaxsport E-commerce (Team)", fa: "فروشگاه آل‌مکس‌اسپرت (تیمی)" },
    duration: { en: "2025", fa: "۱۴۰۴" },
    type: { en: "Remote", fa: "دورکاری" },
    responsibilities: {
      en: [
        "Built the storefront UI with React and Tailwind CSS",
        "Implemented advanced product filtering and search",
        "Integrated the frontend with a Django + PostgreSQL backend",
        "Optimized performance and responsive design",
      ],
      fa: [
        "توسعه رابط فروشگاه با React و Tailwind CSS",
        "پیاده‌سازی فیلترینگ پیشرفته محصولات و جستجو",
        "یکپارچه‌سازی فرانت‌اند با بک‌اند Django + PostgreSQL",
        "بهینه‌سازی عملکرد و طراحی ریسپانسیو",
      ],
    },
    achievements: {
      en: ["Live and in production", "Real team collaboration experience"],
      fa: ["زنده و در حال استفاده", "تجربه واقعی کار تیمی"],
    },
  },
];

export const education = {
  diploma: {
    title: { en: "Computer Diploma", fa: "دیپلم کامپیوتر" },
    subtitle: { en: "Secondary education", fa: "دوره متوسطه" },
  },
  selfTaught: {
    title: { en: "Self-taught & continuous learning", fa: "آموزش خودآموز و مستمر" },
    points: {
      en: [
        "Specialized React, Next.js and Go courses from reputable platforms",
        "Official docs and hands-on projects to really master the tools",
        "Daily learning from MDN, framework docs, GitHub and AI pair-programming",
      ],
      fa: [
        "دوره‌های تخصصی React، Next.js و Go از پلتفرم‌های معتبر",
        "مستندات رسمی و پروژه‌های عملی برای تسلط واقعی بر ابزارها",
        "یادگیری روزانه از MDN، مستندات فریم‌ورک‌ها، GitHub و جفت‌برنامه‌نویسی با AI",
      ],
    } as LocalizedList,
    platforms: ["Udemy", "Sabzlearn", "Documentation", "GitHub", "Claude Code"],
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
      en: "Comfortable reading technical docs and working with English resources daily.",
      fa: "توانایی خواندن مستندات فنی و کار روزانه با منابع انگلیسی.",
    } as Localized,
  },
];
