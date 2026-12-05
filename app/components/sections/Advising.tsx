import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import { site } from "@/data/site";

export default function Advising() {
  return (
    <Container className="py-20">
      <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-l from-sky/25 to-lilac/20 p-6 md:grid-cols-2 md:p-12">
        <Image
          src="/img/advising.webp"
          width={720}
          height={580}
          alt="مشاوره و برنامه‌ریزی کنکور هنر"
          className="mx-auto h-auto w-full max-w-sm"
        />
        <div className="text-center md:text-right">
          <h2 className="text-3xl font-extrabold md:text-4xl">مشاوره و برنامه‌ریزی</h2>
          <p className="mt-4 text-lg leading-8 text-brand/75">
            تیم مشاوران ما آماده‌اند تا شما را به‌صورت شخصی و با توجه به شرایطتان
            در انتخاب منابع درست، شیوه‌ی مطالعه‌ی دروس کنکور هنر و تکنیک‌های
            موفقیت راهنمایی کنند.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <ButtonLink href={site.telegram}>درخواست مشاوره رایگان</ButtonLink>
            <ButtonLink href={site.instagram} variant="light">
              هانوس در اینستاگرام
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  );
}
