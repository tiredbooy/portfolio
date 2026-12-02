import Allmax from "@/public/allmaxsport.png";
import PizzaExpress from "@/public/pizzaexpress.png";
import StorePicture from "@/public/store.png";
import WildOasisWebsite from "@/public/wild-oasis-website.png";
import WildOasis from "@/public/wildoasis.png";
import type { Project, ProjectCategory } from "./types";

export const projectCategories: { id: "all" | ProjectCategory; label: { en: string; fa: string } }[] = [
  { id: "all", label: { en: "All", fa: "همه" } },
  { id: "fullstack", label: { en: "Full-Stack", fa: "فول‌استک" } },
  { id: "webApp", label: { en: "Web Apps", fa: "وب‌اپ" } },
  { id: "desktop", label: { en: "Desktop", fa: "دسکتاپ" } },
  { id: "ecommerce", label: { en: "E-commerce", fa: "فروشگاهی" } },
  { id: "foodBeverage", label: { en: "Food & Drink", fa: "غذا و نوشیدنی" } },
];

export const projects: Project[] = [
  {
    id: "chatTehranspeaker",
    title: { en: "Tehran Speaker Chat", fa: "چت تهران‌اسپیکر" },
    tagline: {
      en: "A chat on the store site, so a buyer gets an answer while they shop",
      fa: "چت روی سایت فروشگاه، تا خریدار همان‌جا جواب بگیرد",
    },
    description: {
      en: "A store owner gets a chat on the Tehran Speaker site. The widget sits on the page, conversations move in real time, and staff can step in and answer the buyer. Built with Node, Express, Socket.IO, and MySQL. Live at chat.tehranspeaker.com.",
      fa: "صاحب فروشگاه روی سایت تهران‌اسپیکر یک چت دارد. ویجت روی صفحه می‌نشیند، گفتگو لحظه‌ای پیش می‌رود و کارکنان می‌توانند وارد شوند و به خریدار جواب بدهند. ساخته‌شده با Node، Express، Socket.IO و MySQL. زنده روی chat.tehranspeaker.com.",
    },
    image: null,
    accent: "from-sky-500 via-indigo-500 to-violet-600",
    category: "fullstack",
    status: "live",
    year: "2026",
    featured: true,
    highlights: {
      en: [
        "Chat widget on the site",
        "Real-time conversations over Socket.IO",
        "Staff can answer the buyer",
        "Conversations stored in MySQL",
      ],
      fa: [
        "ویجت چت روی سایت",
        "گفتگوی لحظه‌ای با Socket.IO",
        "پاسخ کارکنان به خریدار",
        "ذخیره گفتگوها در MySQL",
      ],
    },
    tags: ["Node.js", "Express", "Socket.IO", "MySQL"],
    demo: "https://chat.tehranspeaker.com/",
  },
  {
    id: "tehranspeaker",
    title: { en: "Tehranspeaker Dashboard", fa: "داشبورد تهران‌اسپیکر" },
    tagline: {
      en: "One desk for an audio shop: catalog, live alerts, and a floor demo",
      fa: "یک میز برای فروشگاه صوتی: کاتالوگ، هشدار زنده و دموی حضوری",
    },
    description: {
      en: "An audio-equipment store gets one desk for the work that used to be scattered: the catalog, live alerts, and the tools staff use on the floor. Still in progress. A Go (Gin) backend mounts about 15 independent, toggleable tools behind one token-auth boundary, with MongoDB + GridFS and a Postgres catalog. The React, Vite, and TypeScript dashboard covers catalog management, live SSE notifications, and a tools suite — image and audio studios, an SEO workbench, a QR and short-link generator, and an AI sales assistant with a permanent answer cache. The Audio Lab is built for the shop floor: a Web Audio instrument with a 10-band EQ, 8D/3D spatial effects, generated test signals, and real device-capability detection so a speaker can be demoed in the store.",
      fa: "فروشگاه تجهیزات صوتی یک میز برای کارهایی می‌گیرد که قبلاً پراکنده بود: کاتالوگ، هشدار زنده و ابزارهایی که کارکنان روی کف فروشگاه لازم دارند. هنوز در حال ساخت است. بک‌اند Go (Gin) حدود ۱۵ ابزار مستقل و قابل روشن‌وخاموش را پشت یک لایه احراز توکنی سوار می‌کند، با MongoDB + GridFS و کاتالوگ Postgres. داشبورد React و Vite و TypeScript مدیریت کاتالوگ، اعلان زنده SSE و مجموعه ابزار را دارد — استودیوی تصویر و صدا، میز سئو، ساخت QR و لینک کوتاه، و دستیار فروش هوش مصنوعی با کش دائمی پاسخ. آزمایشگاه صدا برای کف فروشگاه است: ابزار Web Audio با اکولایزر ۱۰ باند، افکت فضایی 8D/3D، سیگنال تست تولیدی و تشخیص واقعی توان دستگاه تا اسپیکر همان‌جا دمو شود.",
    },
    image: null,
    accent: "from-cyan-500 via-blue-500 to-violet-600",
    category: "fullstack",
    status: "inProgress",
    year: "2026",
    featured: true,
    highlights: {
      en: [
        "One desk the shop can turn tools on or off",
        "About 15 tools on a Go (Gin) backend",
        "Audio Lab for in-store speaker demos",
        "Live SSE alerts for the team",
        "AI sales assistant with a permanent answer cache",
        "Token auth around the tools",
      ],
      fa: [
        "یک میز که فروشگاه ابزارهایش را روشن و خاموش می‌کند",
        "حدود ۱۵ ابزار روی بک‌اند Go (Gin)",
        "آزمایشگاه صدا برای دموی اسپیکر در فروشگاه",
        "هشدار زنده SSE برای تیم",
        "دستیار فروش هوش مصنوعی با کش دائمی پاسخ",
        "احراز توکنی دور ابزارها",
      ],
    },
    tags: [
      "Go",
      "Gin",
      "React",
      "TypeScript",
      "Vite",
      "MongoDB",
      "PostgreSQL",
      "TanStack Query",
      "Web Audio API",
      "Docker",
    ],
  },
  {
    id: "gymAutomation",
    title: { en: "Gym Automation Desktop App", fa: "اپ دسکتاپ مدیریت باشگاه" },
    tagline: {
      en: "Members check in at the door; the desk runs the rest of the gym",
      fa: "عضو از در وارد می‌شود؛ میز بقیه کار باشگاه را می‌گرداند",
    },
    description: {
      en: "A gym gets check-in, members, equipment, and billing in one desktop app. It talks directly to fingerprint scanners and access hardware so a scan is an instant check-in, tracks members and equipment in real time, and automates billing. Electron and React on the desk, Redux and React Query keeping a busy screen fast, Django behind the API.",
      fa: "باشگاه ورود، اعضا، تجهیزات و صورت‌حساب را در یک اپ دسکتاپ می‌گیرد. اپ مستقیم با اسکنر اثر انگشت و سخت‌افزار تردد حرف می‌زند تا اسکن همان لحظه ورود باشد، اعضا و تجهیزات را زنده دنبال می‌کند و صورت‌حساب را خودکار می‌کند. Electron و React روی میز، Redux و React Query برای سرعت صفحه شلوغ، و Django پشت API.",
    },
    image: StorePicture,
    accent: "from-amber-500 via-orange-500 to-rose-500",
    category: "desktop",
    status: "completed",
    year: "2025",
    featured: true,
    highlights: {
      en: ["Fingerprint check-in at the door", "Scan handling under 50ms", "Live view of members and equipment", "Billing that runs itself"],
      fa: ["ورود با اثر انگشت از در باشگاه", "پردازش اسکن زیر ۵۰ms", "نمای زنده اعضا و تجهیزات", "صورت‌حسابی که خودش جلو می‌رود"],
    },
    tags: ["Electron.js", "React", "Redux", "React Query", "Django", "Tailwind CSS"],
    github: "https://github.com/tiredbooy",
  },
  {
    id: "wildOasisManagement",
    title: { en: "Wild Oasis Management", fa: "سیستم مدیریت رزرو کابین" },
    tagline: {
      en: "Staff book the cabin, take payment, and see who is arriving",
      fa: "کارکنان کابین را رزرو می‌کنند، پول می‌گیرند و می‌بینند چه کسی می‌آید",
    },
    description: {
      en: "A cabin-rental team gets bookings, guest profiles, payments, and analytics on one dashboard, with charts they can read at a glance. Availability updates in real time, and the screens are built so staff can move quickly. React, React Query, Redux, and Supabase.",
      fa: "تیم اجاره کابین رزرو، پروفایل مهمان، پرداخت و تحلیل را روی یک داشبورد می‌گیرد، با نمودارهایی که یک نگاه کافی است. موجود بودن کابین لحظه‌ای به‌روز می‌شود و صفحه‌ها طوری است که کارکنان سریع کار کنند. React، React Query، Redux و Supabase.",
    },
    image: WildOasis,
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    category: "webApp",
    status: "live",
    year: "2025",
    featured: true,
    highlights: {
      en: ["Bookings the staff can run", "Guest analytics on the same desk", "Payments in the dashboard", "Availability that updates live"],
      fa: ["رزروهایی که کارکنان خودشان می‌گردانند", "تحلیل مهمان روی همان میز", "پرداخت داخل داشبورد", "موجودی کابین که زنده به‌روز می‌شود"],
    },
    tags: ["React", "React Query", "Redux", "Supabase"],
    github: "https://github.com/tiredbooy/Wild-Oasis",
    demo: "http://wild-oasis-mangment.netlify.app",
  },
  {
    id: "wildOasisWebsite",
    title: { en: "Wild Oasis Website", fa: "وبسایت رزرو کابین" },
    tagline: {
      en: "Guests browse the cabins and manage their own booking",
      fa: "مهمان کابین‌ها را می‌بیند و رزرو خودش را مدیریت می‌کند",
    },
    description: {
      en: "A guest gets a fast booking site: browse the cabins, sign in, and manage the reservation without calling the desk. Next.js renders the pages on the server. Auth.js keeps the session. Supabase holds the data.",
      fa: "مهمان یک سایت رزرو سریع می‌گیرد: کابین‌ها را می‌بیند، وارد می‌شود و رزرو را بدون تماس با میز مدیریت می‌کند. Next.js صفحه‌ها را روی سرور می‌سازد. Auth.js نشست را نگه می‌دارد. Supabase داده را دارد.",
    },
    image: WildOasisWebsite,
    accent: "from-violet-500 via-purple-500 to-fuchsia-500",
    category: "webApp",
    status: "live",
    year: "2025",
    featured: false,
    highlights: {
      en: ["Guests book without calling the desk", "Pages rendered on the server", "Sign-in that stays on the booking"],
      fa: ["رزرو مهمان بدون تماس با میز", "صفحه‌هایی که روی سرور ساخته می‌شوند", "ورود که روی خود رزرو می‌ماند"],
    },
    tags: ["Next.js", "React", "Auth.js", "Supabase"],
    github: "https://github.com/tiredbooy/the-wild-oasis-website",
    demo: "https://the-wild-oasis-website-iota-dusky.vercel.app/",
  },
  {
    id: "allmaxsport",
    title: { en: "Allmaxsport E-commerce", fa: "فروشگاه آنلاین آل‌مکس" },
    tagline: {
      en: "A fitness store that is live and taking orders",
      fa: "فروشگاه لوازم ورزشی که زنده است و سفارش می‌گیرد",
    },
    description: {
      en: "Shoppers get a fitness-equipment store they can filter, search, review, and buy from on a phone or a desktop. Built with a team — I owned the frontend and wired it to a Django and PostgreSQL backend. It is live and selling.",
      fa: "خریدار یک فروشگاه لوازم ورزشی می‌گیرد که فیلتر کند، بگردد، نظر بخواند و از گوشی یا دسکتاپ بخرد. با یک تیم ساخته شد — فرانت‌اند با من بود و به بک‌اند Django و PostgreSQL وصل شد. زنده است و فروش دارد.",
    },
    image: Allmax,
    accent: "from-blue-500 via-indigo-500 to-purple-500",
    category: "ecommerce",
    status: "live",
    year: "2025",
    featured: false,
    highlights: {
      en: ["A catalog shoppers can filter and search", "Reviews on the product", "Payment processing", "Inventory the store can run"],
      fa: ["کاتالوگی که خریدار فیلتر و جستجو می‌کند", "نظر روی خود محصول", "پردازش پرداخت", "موجودی که فروشگاه اداره می‌کند"],
    },
    tags: ["React", "Django", "Tailwind CSS", "PostgreSQL"],
    demo: "https://allmaxsport.com/",
  },
  {
    id: "pizzaExpress",
    title: { en: "Pizza Express", fa: "پیتزا اکسپرس" },
    tagline: {
      en: "A customer orders a pizza and sees how far the delivery is",
      fa: "مشتری پیتزا سفارش می‌دهد و فاصله تحویل را می‌بیند",
    },
    description: {
      en: "A pizza shop gets a short path from the menu to checkout, and the customer sees a map that estimates delivery distance while they order. React and Tailwind, kept light so the order stays fast.",
      fa: "پیتزا فروشی یک مسیر کوتاه از منو تا پرداخت می‌گیرد و مشتری روی نقشه می‌بیند تحویل چقدر فاصله دارد، همان وقت که سفارش می‌دهد. React و Tailwind، سبک نگه داشته شده تا سفارش سریع بماند.",
    },
    image: PizzaExpress,
    accent: "from-red-500 via-orange-500 to-amber-500",
    category: "foodBeverage",
    status: "live",
    year: "2025",
    featured: false,
    highlights: {
      en: ["A map of the delivery run", "Distance that updates while they order", "A short path to checkout", "A light app that stays out of the way"],
      fa: ["نقشه مسیر تحویل", "فاصله‌ای که وسط سفارش به‌روز می‌شود", "مسیر کوتاه تا پرداخت", "اپی سبک که جلوی سفارش را نمی‌گیرد"],
    },
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/tiredbooy/pizza-express",
    demo: "https://tiredbooy.github.io/pizza-express",
  },
];
