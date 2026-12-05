import { Sparkle } from "../ui/Doodles";

const items = [
  "درک عمومی هنر",
  "خلاقیت تصویری",
  "خلاقیت نمایشی",
  "ریاضی و فیزیک",
  "مشاوره و برنامه‌ریزی",
  "آمادگی آزمون عملی",
  "زیر نظر اساتید برتر",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-8 pl-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 whitespace-nowrap">
          {t}
          <Sparkle className="h-5 w-5 text-lime" />
        </span>
      ))}
    </div>
  );
}

/** Tilted scrolling band between the hero and the content. */
export default function Ribbon() {
  return (
    <div className="relative z-10 -my-2 overflow-hidden py-6" aria-hidden>
      <div className="-mx-4 -rotate-2 border-y-2 border-brand bg-brand py-4 text-lg font-bold text-white shadow-soft md:text-2xl">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
