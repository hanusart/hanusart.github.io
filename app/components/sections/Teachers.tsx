import Image from "next/image";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { teachers } from "@/data/people";

export default function Teachers() {
  return (
    <section id="teachers" className="bg-mint py-20 text-leaf">
      <Container>
        <SectionHeading
          eyebrow="اساتید"
          title="آشنایی با اساتید هانوس"
          subtitle="کلاس‌های هانوس را اساتید مجرب کنکور هنر با روش‌های نوین آموزشی برگزار می‌کنند."
          className="[&_h2]:text-leaf [&_p]:text-leaf/70 [&_span]:bg-lime/30 [&_span]:text-leaf"
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {teachers.map((t) => (
            <article
              key={t.name}
              className="overflow-hidden rounded-3xl bg-white text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="bg-gradient-to-b from-lime/30 to-lime/5 px-4 pt-4">
                <Image
                  src={t.image}
                  width={400}
                  height={400}
                  alt={t.name}
                  className="mx-auto h-auto w-full max-w-[200px] grayscale-[30%]"
                />
              </div>
              <div className="px-3 py-4">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="mt-1 text-sm font-medium text-leaf/80">{t.course}</p>
                {t.major && <p className="mt-1 text-xs text-leaf/55">{t.major}</p>}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
