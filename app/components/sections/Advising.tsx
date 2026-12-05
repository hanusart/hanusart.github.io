import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { Sparkle } from "../ui/Doodles";
import { site } from "@/data/site";

export default function Advising() {
  return (
    <Container className="pt-20 md:pt-28">
      <Reveal>
        <div className="relative grid items-center gap-8 rounded-[2.5rem] border-2 border-brand bg-[#E2F0FF] p-6 shadow-pop md:grid-cols-2 md:p-12">
          <Sparkle className="absolute -top-5 right-10 h-10 w-10 animate-float text-sun" />
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-[8%] rounded-[58%_42%_38%_62%/55%_61%_39%_45%] bg-white" />
            <Image
              src="/img/advising.webp"
              width={720}
              height={580}
              alt="مشاوره و برنامه‌ریزی کنکور هنر"
              className="relative h-auto w-full"
            />
          </div>
          <div className="text-center md:text-right">
            <span className="inline-block rotate-2 rounded-lg bg-sky px-3 py-1 text-sm font-bold text-white">
              مشاوره‌ی شخصی
            </span>
            <h2 className="mt-4 text-3xl font-black md:text-[2.6rem]">
              مشاوره و برنامه‌ریزی
            </h2>
            <p className="mt-4 text-lg leading-8 text-brand/75">
              تیم مشاوران ما آماده‌اند تا شما را به‌صورت شخصی و با توجه به
              شرایطتان در انتخاب منابع درست، شیوه‌ی مطالعه‌ی دروس کنکور هنر و
              تکنیک‌های موفقیت راهنمایی کنند.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <ButtonLink href={site.telegram}>درخواست مشاوره رایگان</ButtonLink>
              <ButtonLink href={site.instagram} variant="outline">
                هانوس در اینستاگرام
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
