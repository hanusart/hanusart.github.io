import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-blush via-white to-lilac/25">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lilac/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-10 h-72 w-72 rounded-full bg-rose/25 blur-3xl" />
      <Container className="relative grid items-center gap-8 py-12 md:grid-cols-2 md:py-20">
        <div className="text-center md:text-right">
          <span className="inline-block rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand-light shadow-sm">
            کلاس، مشاوره و برنامه‌ریزی کنکور هنر
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.35] md:text-5xl">
            هانوس در جست‌وجوی{" "}
            <span className="bg-gradient-to-l from-brand to-lilac bg-clip-text text-transparent">
              هنرمندان آینده
            </span>
          </h1>
          <p className="mt-5 text-lg leading-8 text-brand/70">
            ما تیمی از متخصصان و علاقه‌مندان به هنر هستیم که با هدف کمک به
            داوطلبان کنکور هنر گرد هم آمده‌ایم تا مسیر شما هموارتر از آن چیزی شود
            که فکرش را می‌کنید.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <ButtonLink href={site.telegram}>ثبت‌نام و مشاوره رایگان</ButtonLink>
            <ButtonLink href="#classes" variant="outline">
              آشنایی با کلاس‌ها
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <Image
            src="/img/hero.webp"
            alt="دانش‌آموز در حال مطالعه برای کنکور هنر"
            width={960}
            height={722}
            priority
            className="h-auto w-full drop-shadow-xl"
          />
        </div>
      </Container>
    </section>
  );
}
