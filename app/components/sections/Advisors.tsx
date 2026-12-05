import Image from "next/image";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { advisors } from "@/data/people";

const rings = ["from-sky to-sky/40", "from-lilac to-lilac/40", "from-rose to-rose/40", "from-lime to-lime/40"];

export default function Advisors() {
  return (
    <section id="advisors" className="pb-20">
      <Container>
        <SectionHeading
          eyebrow="مشاوران"
          title="آشنایی با گروه مشاوران هانوس"
          subtitle="مشاوران هانوس با توجه به شرایط هر داوطلب، از انتخاب منابع تا برنامه‌ریزی روزانه همراه شما هستند."
        />
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {advisors.map((a, i) => (
            <article key={a.name} className="text-center">
              <div className={`mx-auto aspect-square w-full max-w-[220px] rounded-full bg-gradient-to-b p-1.5 ${rings[i % rings.length]}`}>
                <Image
                  src={a.image}
                  width={400}
                  height={400}
                  alt={a.name}
                  className="h-full w-full rounded-full bg-white object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold">{a.name}</h3>
              <p className="mt-1 text-sm text-brand/70">{a.university}</p>
              <p className="text-sm text-brand/50">{a.major}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
