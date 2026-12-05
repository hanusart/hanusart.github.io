import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import { Arrow, Brush, Flower, Sparkle, Squiggle } from "../ui/Doodles";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="dots relative -mt-24 overflow-hidden pt-32 md:pt-36">
      {/* floating doodles */}
      <Sparkle className="absolute right-[6%] top-36 hidden h-8 w-8 animate-float text-sun md:block" />
      <Flower className="absolute left-[4%] top-40 h-12 w-12 animate-spinslow text-rose/80 md:h-16 md:w-16" />
      <Squiggle className="absolute bottom-16 right-[45%] hidden h-6 w-24 text-sky md:block" />

      <Container className="relative grid items-center gap-10 pb-16 md:grid-cols-[1.1fr_1fr] md:pb-24">
        <div className="text-center md:text-right">
          <span className="inline-flex rotate-[-2deg] items-center gap-2 rounded-full border-2 border-brand bg-white px-4 py-1.5 text-sm font-bold shadow-pop-sm">
            <Sparkle className="h-4 w-4 text-lilac" />
            کلاس، مشاوره و برنامه‌ریزی کنکور هنر
          </span>

          <h1 className="mt-7 text-[2.6rem] font-black leading-[1.3] md:text-6xl md:leading-[1.25]">
            هانوس در جست‌وجوی{" "}
            <span className="relative inline-block whitespace-nowrap">
              <Brush className="absolute inset-x-[-6%] bottom-[0.05em] -z-10 h-[0.55em] w-[112%] text-lime" />
              هنرمندان آینده
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-brand/75 md:mx-0">
            ما تیمی از متخصصان و علاقه‌مندان به هنر هستیم که با هدف کمک به
            داوطلبان کنکور هنر گرد هم آمده‌ایم تا مسیر شما هموارتر از آن چیزی شود
            که فکرش را می‌کنید.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <ButtonLink href={site.telegram}>ثبت‌نام و مشاوره رایگان</ButtonLink>
            <ButtonLink href="#classes" variant="outline">
              آشنایی با کلاس‌ها
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="absolute inset-[6%] animate-blob bg-gradient-to-br from-lilac via-rose to-sun opacity-90" />
          <div className="absolute inset-[6%] translate-x-3 translate-y-3 animate-blob rounded-[inherit] border-2 border-brand/70 [animation-delay:-3s]" />
          <Image
            src="/img/hero.webp"
            alt="کتاب، ساعت و وسایل نقاشی برای مطالعه‌ی کنکور هنر"
            width={960}
            height={722}
            priority
            className="relative h-auto w-full animate-float-slow drop-shadow-2xl"
          />

          {/* stickers */}
          <div className="absolute -right-2 top-2 rotate-6 rounded-2xl border-2 border-brand bg-white px-4 py-2 text-center shadow-pop-sm md:-right-8">
            <div className="text-2xl font-black text-brand">۵۰۰+</div>
            <div className="text-xs font-bold text-brand/70">هنرجوی موفق</div>
          </div>
          <div className="absolute -left-2 bottom-6 -rotate-6 rounded-2xl border-2 border-brand bg-lime px-4 py-2 text-sm font-bold shadow-pop-sm md:-left-6">
            تایید شده توسط وزارت علوم ✓
          </div>
          <Arrow className="absolute -bottom-10 right-6 hidden h-14 w-20 text-brand/60 md:block" />
        </div>
      </Container>
    </section>
  );
}
