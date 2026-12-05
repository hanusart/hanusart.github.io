import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { Sparkle, Wave } from "../ui/Doodles";
import { teachers } from "@/data/people";

const tilt = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];
const bg = ["bg-lime/60", "bg-rose/40", "bg-sky/40", "bg-lilac/40", "bg-sun/50"];

export default function Teachers() {
  return (
    <section id="teachers" className="relative bg-mint text-leaf">
      <Wave className="absolute -top-[59px] h-[60px] w-full text-mint" />
      <Sparkle className="absolute left-[8%] top-16 h-8 w-8 animate-float text-lime" />
      <Container className="py-20 md:py-28">
        <SectionHeading
          eyebrow="اساتید"
          tone="lime"
          title="آشنایی با اساتید هانوس"
          subtitle="کلاس‌های هانوس را اساتید مجرب کنکور هنر با روش‌های نوین آموزشی برگزار می‌کنند."
        />
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {teachers.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure
                className={`relative mx-auto max-w-[220px] bg-white p-2.5 pb-4 shadow-soft transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 ${tilt[i % tilt.length]}`}
              >
                <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-3 bg-sun/70" />
                <div className={`overflow-hidden ${bg[i % bg.length]}`}>
                  <Image
                    src={t.image}
                    width={400}
                    height={400}
                    alt={t.name}
                    className="h-auto w-full mix-blend-multiply"
                  />
                </div>
                <figcaption className="mt-3 text-center">
                  <div className="text-lg font-black text-brand">{t.name}</div>
                  <div className="mt-0.5 text-sm font-semibold text-leaf">{t.course}</div>
                  {t.major && <div className="mt-0.5 text-xs text-leaf/60">{t.major}</div>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
      <Wave className="absolute -bottom-px h-[60px] w-full rotate-180 text-cream" />
    </section>
  );
}
