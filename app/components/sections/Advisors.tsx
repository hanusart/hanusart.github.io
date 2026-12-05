import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { advisors } from "@/data/people";

const fills = ["bg-sky", "bg-lilac", "bg-rose", "bg-lime"];
const shapes = [
  "42% 58% 63% 37% / 41% 44% 56% 59%",
  "58% 42% 38% 62% / 55% 61% 39% 45%",
  "50% 50% 35% 65% / 60% 40% 60% 40%",
  "63% 37% 54% 46% / 45% 55% 45% 55%",
];

export default function Advisors() {
  return (
    <section id="advisors" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="مشاوران"
          tone="sky"
          title="آشنایی با گروه مشاوران هانوس"
          subtitle="مشاوران هانوس با توجه به شرایط هر داوطلب، از انتخاب منابع تا برنامه‌ریزی روزانه همراه شما هستند."
        />
        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {advisors.map((a, i) => (
            <Reveal key={a.name} delay={i * 90} className="group text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[220px]">
                <div
                  className={`absolute inset-0 translate-x-2 translate-y-2 border-2 border-brand transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3 ${fills[i % fills.length]}`}
                  style={{ borderRadius: shapes[i % shapes.length] }}
                />
                <div
                  className="relative h-full w-full overflow-hidden border-2 border-brand bg-white"
                  style={{ borderRadius: shapes[i % shapes.length] }}
                >
                  <Image
                    src={a.image}
                    width={400}
                    height={400}
                    alt={a.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-black md:text-xl">{a.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand/75">{a.university}</p>
              <p className="text-sm text-brand/55">{a.major}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
