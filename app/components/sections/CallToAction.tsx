import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";
import { site } from "@/data/site";

export default function CallToAction() {
  return (
    <Container>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-brand to-brand-light px-6 py-12 text-center text-white md:py-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-lilac/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-48 w-48 rounded-full bg-rose/30 blur-2xl" />
        <h2 className="relative text-3xl font-extrabold md:text-4xl">
          مسیر کنکور هنر را با هانوس شروع کنید
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-white/80">
          برای مشاوره‌ی رایگان و ثبت‌نام کلاس‌ها، در تلگرام به ما پیام دهید یا با
          شماره‌ی {site.phoneDisplay} تماس بگیرید.
        </p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={site.telegram} variant="light">
            پیام در تلگرام
          </ButtonLink>
          <ButtonLink href={site.telegramChannel} className="border-2 border-white/60 !bg-transparent !shadow-none hover:!bg-white/10">
            کانال تلگرام هانوس
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
