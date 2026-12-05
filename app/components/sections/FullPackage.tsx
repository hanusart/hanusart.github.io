import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { Brush, Flower, Sparkle } from "../ui/Doodles";
import { site } from "@/data/site";

const stats = [
  { value: "۴", label: "درس کنکور هنر، کامل و ویدئویی" },
  { value: "۱۸۵", label: "جلسه تدریس با متدهای مدرن" },
  { value: "۹۰", label: "دقیقه آموزش روزانه، با بازدهی بالا" },
];

export default function FullPackage() {
  return (
    <section id="package" className="px-3 md:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-brand-dark text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lilac/40 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-rose/30 blur-3xl" />
        <Flower className="absolute bottom-10 right-8 h-14 w-14 animate-spinslow text-lilac/70" />
        <Sparkle className="absolute left-[45%] top-12 h-6 w-6 animate-float text-lime" />

        <Container className="relative grid items-center gap-10 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div className="text-center md:text-right">
            <span className="inline-block -rotate-2 rounded-lg bg-lime px-3 py-1 text-sm font-bold text-brand">
              پکیج ویدئویی
            </span>
            <h2 className="mt-4 text-3xl font-black md:text-5xl md:leading-tight">
              پکیج صفر تا صد کنکور هنر
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/80">
              فقط{" "}
              <span className="relative inline-block font-bold text-white">
                <Brush className="absolute inset-x-[-4%] bottom-0 -z-0 h-[0.5em] w-[108%] text-lilac/60" />
                <span className="relative">با روزی ۹۰ دقیقه</span>
              </span>{" "}
              مطالعه و دیدن ویدئوها، به بهترین نتیجه در کنکور هنر خواهید رسید.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s, i) => (
                <Reveal key={s.value} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-3 text-center backdrop-blur md:p-4">
                    <div className="text-3xl font-black text-lime md:text-5xl">{s.value}</div>
                    <div className="mt-1 text-xs leading-5 text-white/75 md:text-sm">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <ButtonLink href={site.telegram} variant="lime" className="!shadow-[4px_4px_0_0_#fff] hover:!shadow-[7px_7px_0_0_#fff]">
                خرید پکیج
              </ButtonLink>
              <ButtonLink
                href={site.telegram}
                variant="outline"
                className="!border-white !bg-transparent !text-white !shadow-none hover:!bg-white/10"
              >
                ارتباط با مشاور
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <div className="absolute inset-[10%] rounded-[42%_58%_63%_37%/41%_44%_56%_59%] bg-gradient-to-br from-lilac to-rose opacity-80" />
            <Image
              src="/img/package.webp"
              width={720}
              height={697}
              alt="پکیج صفر تا صد کنکور هنر"
              className="relative h-auto w-full animate-float-slow drop-shadow-2xl"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
