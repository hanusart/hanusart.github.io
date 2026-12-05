import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import majors from "@/data/majors.json";
import practicalExams from "@/data/practical-exams.json";

export default function Majors() {
  return (
    <section id="majors" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="رشته‌ها"
          title="رشته‌های کنکور هنر"
          subtitle="از نقاشی و گرافیک تا سینما و موسیقی؛ در انتخاب رشته و آمادگی آزمون عملی کنار شما هستیم."
        />
        <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
          {majors.map((m) => (
            <li
              key={m}
              className="rounded-full border border-lilac/50 bg-white px-4 py-2 text-sm font-medium transition hover:border-brand hover:bg-brand hover:text-white md:text-base"
            >
              {m}
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-center text-2xl font-bold">آزمون‌های عملی</h3>
        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
          {practicalExams.map((m) => (
            <li
              key={m}
              className="rounded-full bg-gradient-to-l from-blush to-lilac/30 px-4 py-2 text-sm font-medium md:text-base"
            >
              {m}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
