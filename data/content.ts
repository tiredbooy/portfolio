import type { Localized } from "./types";

/**
 * Section headings, eyebrows and recurring UI strings — all in one place so the
 * site reads the same way it's written.
 */
export const content = {
  nav: {
    home: { en: "Home", fa: "خانه" },
    skills: { en: "Skills", fa: "مهارت‌ها" },
    projects: { en: "Work", fa: "نمونه‌کار" },
    contact: { en: "Contact", fa: "تماس" },
    resume: { en: "Résumé", fa: "رزومه" },
  } as Record<string, Localized>,

  hero: {
    badge: { en: "Open to work", fa: "آماده همکاری" } as Localized,
    viewWork: { en: "View my work", fa: "نمونه‌کارها" } as Localized,
    resume: { en: "Résumé", fa: "رزومه" } as Localized,
    scroll: { en: "Scroll", fa: "اسکرول" } as Localized,
  },

  skills: {
    eyebrow: { en: "What I work with", fa: "ابزارهای کاری من" } as Localized,
    title: { en: "Skills & Stack", fa: "مهارت‌ها و تکنولوژی‌ها" } as Localized,
    subtitle: {
      en: "React and Next.js on the screen. Go and Node for the services. Postgres, MySQL, MongoDB, and Redis for the data.",
      fa: "React و Next.js روی صفحه. Go و Node برای سرویس. Postgres و MySQL و MongoDB و Redis برای داده.",
    } as Localized,
  },

  projects: {
    eyebrow: { en: "Selected work", fa: "نمونه‌کارهای منتخب" } as Localized,
    title: { en: "Work a client can run", fa: "کاری که مشتری با آن کار می‌کند" } as Localized,
    subtitle: {
      en: "A live store chatbot. Two private builds for companies: a shop desk and a gym door. Practice builds are marked.",
      fa: "یک چت‌بات زنده فروشگاهی. دو ساخت خصوصی برای شرکت‌ها: میز فروشگاه و در باشگاه. تمرین‌ها مشخص شده‌اند.",
    } as Localized,
    featured: { en: "Featured", fa: "ویژه" } as Localized,
    keyFeatures: { en: "Highlights", fa: "نکات کلیدی" } as Localized,
    techStack: { en: "Built with", fa: "ساخته‌شده با" } as Localized,
    sourceCode: { en: "Source", fa: "سورس" } as Localized,
    liveDemo: { en: "Live demo", fa: "دمو زنده" } as Localized,
    viewCode: { en: "Code", fa: "کد" } as Localized,
    viewDemo: { en: "Demo", fa: "دمو" } as Localized,
    explore: { en: "View details", fa: "جزئیات" } as Localized,
    filterLabel: { en: "Work categories", fa: "دسته نمونه‌کار" } as Localized,
    close: { en: "Close", fa: "بستن" } as Localized,
    ctaQuestion: {
      en: "Want this for your own customers? Say what they need to do.",
      fa: "همین را برای مشتری خودت می‌خواهی؟ بگو باید چه کار کند.",
    } as Localized,
    ctaButton: { en: "Start a project", fa: "شروع پروژه" } as Localized,
    caseStudy: { en: "Case study", fa: "شرح کار" } as Localized,
    practice: { en: "Practice", fa: "تمرین" } as Localized,
    privateWork: { en: "Private", fa: "خصوصی" } as Localized,
  },

  work: {
    back: { en: "All work", fa: "همه کارها" } as Localized,
    who: { en: "Who uses it", fa: "چه کسی استفاده می‌کند" } as Localized,
    built: { en: "What I built", fa: "چه ساختم" } as Localized,
    decision: { en: "Decision", fa: "تصمیم" } as Localized,
    ask: { en: "Ask about it", fa: "درباره این بپرس" } as Localized,
  },

  status: {
    live: { en: "Live", fa: "زنده" } as Localized,
    completed: { en: "Completed", fa: "تکمیل‌شده" } as Localized,
    inProgress: { en: "In progress", fa: "در حال ساخت" } as Localized,
  } as Record<string, Localized>,

  contact: {
    eyebrow: { en: "Get in touch", fa: "در تماس باشیم" } as Localized,
    title: { en: "Let's build something", fa: "بیا چیزی بسازیم" } as Localized,
    subtitle: {
      en: "Send the work: who uses it, what they need to do, and which system it must talk to. I reply within a day.",
      fa: "کار را بفرست: چه کسی استفاده می‌کند، چه کاری باید بکند، و به کدام سیستم باید وصل شود. ظرف یک روز جواب می‌دهم.",
    } as Localized,
    connect: { en: "Find me online", fa: "آنلاین پیدایم کن" } as Localized,
    formTitle: { en: "Send a message", fa: "ارسال پیام" } as Localized,
    name: { en: "Name", fa: "نام" } as Localized,
    namePlaceholder: { en: "Your name", fa: "نام شما" } as Localized,
    emailLabel: { en: "Email", fa: "ایمیل" } as Localized,
    emailPlaceholder: { en: "you@email.com", fa: "you@email.com" } as Localized,
    subject: { en: "Subject", fa: "موضوع" } as Localized,
    subjectPlaceholder: { en: "What's this about?", fa: "درباره چیست؟" } as Localized,
    message: { en: "Message", fa: "پیام" } as Localized,
    messagePlaceholder: { en: "Tell me about it…", fa: "برایم بگو…" } as Localized,
    send: { en: "Send message", fa: "ارسال پیام" } as Localized,
    sending: { en: "Sending…", fa: "در حال ارسال…" } as Localized,
    success: { en: "Sent — thanks! I'll be in touch soon.", fa: "ارسال شد — ممنون! به‌زودی در تماس خواهم بود." } as Localized,
    error: { en: "Something went wrong. Try again or email me directly.", fa: "مشکلی پیش آمد. دوباره تلاش کن یا مستقیم ایمیل بزن." } as Localized,
  },

  footer: {
    built: {
      en: "Built with Next.js, Tailwind & a lot of coffee.",
      fa: "ساخته‌شده با Next.js، Tailwind و کلی قهوه.",
    } as Localized,
    forAgents: { en: "Facts for assistants", fa: "واقعیت‌ها برای دستیارها" } as Localized,
  },
};
