// Content recovered from the frontend's git history (the hardcoded
// landing/classes components), used while the backend is offline.

export type Teacher = { name: string; course: string; major?: string; image: string };
export type Advisor = { name: string; major: string; university: string; image: string };

export const teachers: Teacher[] = [
  { name: "دانیال قزوینیان", course: "درک عمومی ریاضی و فیزیک", major: "کارشناس ارتباط تصویری", image: "/img/teacher-danial.webp" },
  { name: "روژینا آزادی", course: "درک عمومی هنر", major: "کارشناس ارتباط تصویری", image: "/img/teacher-rojina.webp" },
  { name: "آیلین شباهنگ", course: "خلاقیت تصویری", major: "کارشناس ارتباط تصویری", image: "/img/teacher-ilin.webp" },
  { name: "المیرا آزاد", course: "خلاقیت نمایشی", major: "کارشناس ارتباط تصویری", image: "/img/teacher-elmira.webp" },
  { name: "فاطمه اکبری", course: "مدرس هانوس", image: "/img/teacher-fatemeh.webp" },
];

export const advisors: Advisor[] = [
  { name: "نادر امیرخانی", major: "کارشناس نقاشی", university: "دانشگاه هنر اصفهان", image: "/img/advisor-nader.webp" },
  { name: "کوثر کریمی", major: "کارشناس نقاشی", university: "دانشگاه الزهرا", image: "/img/advisor-kosar.webp" },
  { name: "پرنیا محمدزاده", major: "کارشناس نقاشی", university: "دانشگاه تهران", image: "/img/advisor-parnia.webp" },
  { name: "زهرا بهاری", major: "کارشناس نقاشی", university: "دانشگاه تهران", image: "/img/advisor-zahra.webp" },
];

export const classes = [
  { title: "درک عمومی هنر", teacher: "روژینا آزادی", image: "/img/class-art.webp", tone: "pink" },
  { title: "خلاقیت تصویری", teacher: "آیلین شباهنگ", image: "/img/class-visual.webp", tone: "lilac" },
  { title: "خلاقیت نمایشی", teacher: "المیرا آزاد", image: "/img/class-drama.webp", tone: "blue" },
  { title: "ریاضی و فیزیک", teacher: "دانیال قزوینیان", image: "/img/class-math.webp", tone: "lime" },
] as const;

// A practical-exam drawing class also existed, taught by Nader Amirkhani.
export const practicalClass = {
  title: "کلاس طراحی هانوس، ویژه‌ی آزمون عملی",
  teacher: "نادر امیرخانی",
};
