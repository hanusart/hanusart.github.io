import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { classes, practicalClass } from "@/data/people";
import { site } from "@/data/site";

const tones = {
  pink: { card: "bg-blush", tape: "bg-rose/60" },
  lilac: { card: "bg-[#F1E1FF]", tape: "bg-lilac/60" },
  blue: { card: "bg-[#E2F0FF]", tape: "bg-sky/60" },
  lime: { card: "bg-[#EEFBD3]", tape: "bg-lime/80" },
} as const;

const tilt = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-3"];

export default function Classes() {
  return (
    <section id="classes" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="کلاس‌های ما"
          title="معرفی کلاس‌های هانوس"
          subtitle="مجموعه‌ی هانوس، کلاس‌های آموزشی را با بهترین اساتید به همراه روش‌های نوین آموزشی در اختیار شما قرار می‌دهد."
        />
        <div className="mt-14 grid grid-cols-2 gap-5 md:gap-8 lg:grid-cols-4">
          {classes.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block rounded-[1.75rem] border-2 border-brand p-4 text-center shadow-pop-sm transition duration-300 hover:rotate-0 hover:shadow-pop md:p-6 ${tones[c.tone].card} ${tilt[i]}`}
              >
                <span
                  className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] rounded-sm ${tones[c.tone].tape}`}
                />
                <Image
                  src={c.image}
                  width={360}
                  height={360}
                  alt=""
                  className="mx-auto h-auto w-full max-w-[170px] transition duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                />
                <h3 className="mt-3 text-lg font-black md:text-xl">{c.title}</h3>
                <p className="mt-1 text-sm font-medium text-brand/70 md:text-base">
                  مدرس: {c.teacher}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <p className="rotate-[-1deg] rounded-2xl border-2 border-dashed border-brand/40 bg-white px-5 py-3 text-center font-semibold text-brand/80">
            ✏️ {practicalClass.title} — مدرس: {practicalClass.teacher}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
