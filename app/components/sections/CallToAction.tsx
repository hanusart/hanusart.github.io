import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { Flower, Sparkle, Squiggle } from "../ui/Doodles";
import { site } from "@/data/site";

export default function CallToAction() {
  return (
    <Container>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-brand bg-lime px-6 py-14 text-center shadow-pop md:py-20">
          <Flower className="absolute -right-6 -top-6 h-24 w-24 animate-spinslow text-rose" />
          <Sparkle className="absolute bottom-8 left-10 h-10 w-10 animate-float text-brand" />
          <Squiggle className="absolute bottom-10 right-[15%] hidden h-6 w-28 text-lilac md:block" />
          <h2 className="relative text-3xl font-black md:text-5xl">
            مسیر کنکور هنر را با هانوس شروع کنید
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg font-medium leading-8 text-brand/80">
            برای مشاوره‌ی رایگان و ثبت‌نام کلاس‌ها، در تلگرام به ما پیام دهید یا با
            شماره‌ی {site.phoneDisplay} تماس بگیرید.
          </p>
          <div className="relative mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink href={site.telegram}>پیام در تلگرام</ButtonLink>
            <ButtonLink href={site.telegramChannel} variant="outline">
              کانال تلگرام هانوس
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
