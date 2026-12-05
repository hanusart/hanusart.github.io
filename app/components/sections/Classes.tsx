import Image from "next/image";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { classes, practicalClass } from "@/data/people";
import { site } from "@/data/site";

const tones = {
  pink: "bg-blush",
  lilac: "bg-lilac/20",
  blue: "bg-sky/20",
  lime: "bg-lime/25",
} as const;

export default function Classes() {
  return (
    <section id="classes" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="کلاس‌های ما"
          title="معرفی کلاس‌های هانوس"
          subtitle="مجموعه‌ی هانوس، کلاس‌های آموزشی را با بهترین اساتید به همراه روش‌های نوین آموزشی در اختیار شما قرار می‌دهد."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {classes.map((c) => (
            <a
              key={c.title}
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className={`group rounded-3xl p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-soft md:p-6 ${tones[c.tone]}`}
            >
              <Image
                src={c.image}
                width={360}
                height={360}
                alt=""
                className="mx-auto h-auto w-full max-w-[180px] transition duration-300 group-hover:scale-105"
              />
              <h3 className="mt-4 text-lg font-bold md:text-xl">{c.title}</h3>
              <p className="mt-1 text-sm text-brand/65 md:text-base">
                مدرس: {c.teacher}
              </p>
            </a>
          ))}
        </div>
        <p className="mt-8 text-center text-brand/70">
          {practicalClass.title} — مدرس: {practicalClass.teacher}
        </p>
      </Container>
    </section>
  );
}
