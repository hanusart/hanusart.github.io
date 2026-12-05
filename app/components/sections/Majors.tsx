import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import majors from "@/data/majors.json";
import practicalExams from "@/data/practical-exams.json";

const chip = [
  "bg-blush",
  "bg-[#F1E1FF]",
  "bg-[#E2F0FF]",
  "bg-[#EEFBD3]",
  "bg-[#FFF1CC]",
];

function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-3 pl-3" aria-hidden={hidden || undefined}>
      {items.map((m, i) => (
        <li
          key={m}
          className={`whitespace-nowrap rounded-full border-2 border-brand px-5 py-2.5 text-base font-bold shadow-pop-sm md:text-lg ${chip[i % chip.length]}`}
        >
          {m}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="mask-fade-x overflow-hidden py-2">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Majors() {
  return (
    <section id="majors" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="رشته‌ها"
          tone="rose"
          title="رشته‌های کنکور هنر"
          subtitle="از نقاشی و گرافیک تا سینما و موسیقی؛ در انتخاب رشته و آمادگی آزمون عملی کنار شما هستیم."
        />
      </Container>
      <div className="mt-12 space-y-4">
        <Track items={majors} />
        <Track items={practicalExams} reverse />
      </div>
    </section>
  );
}
