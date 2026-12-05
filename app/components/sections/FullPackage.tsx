import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import { site } from "@/data/site";

const points = [
  { icon: "/icons/play-alt.svg", text: "محتوای کامل ویدئویی ۴ درس کنکور هنر" },
  { icon: "/icons/book.svg", text: "۱۸۵ جلسه تدریس بر اساس متدهای مدرن آموزشی" },
  { icon: "/icons/clock-three.svg", text: "۹۰ دقیقه آموزش روزانه با بازدهی بالا" },
];

export default function FullPackage() {
  return (
    <section id="package" className="bg-gradient-to-b from-sky/15 to-white py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div className="order-2 text-center md:order-1 md:text-right">
          <span className="inline-block rounded-full bg-sky/25 px-4 py-1 text-sm font-semibold">
            پکیج ویدئویی
          </span>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            پکیج صفر تا صد کنکور هنر
          </h2>
          <p className="mt-4 text-lg leading-8 text-brand/70">
            فقط <strong className="text-brand">با روزی ۹۰ دقیقه</strong> مطالعه و
            دیدن ویدئوها، به بهترین نتیجه در کنکور هنر خواهید رسید.
          </p>
          <ul className="mt-6 space-y-3 text-right">
            {points.map((p) => (
              <li key={p.text} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blush">
                  <Image src={p.icon} width={22} height={22} alt="" />
                </span>
                <span className="font-medium">{p.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <ButtonLink href={site.telegram}>خرید پکیج</ButtonLink>
            <ButtonLink href={site.telegram} variant="outline">
              ارتباط با مشاور
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/img/package.webp"
          width={720}
          height={697}
          alt="پکیج صفر تا صد کنکور هنر"
          className="order-1 mx-auto h-auto w-full max-w-sm md:order-2 md:max-w-md"
        />
      </Container>
    </section>
  );
}
