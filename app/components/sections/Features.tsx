import Image from "next/image";
import Container from "../ui/Container";

const features = [
  { icon: "/icons/check.svg", title: "تایید شده توسط وزارت علوم" },
  { icon: "/icons/graduate.svg", title: "۵۰۰+ هنرجوی موفق هانوسی" },
  { icon: "/icons/laptop.svg", title: "زیر نظر مشاوران و اساتید برتر" },
];

export default function Features() {
  return (
    <Container className="relative z-10 -mt-8">
      <ul className="grid gap-4 rounded-3xl bg-brand p-6 text-white shadow-soft sm:grid-cols-3 md:p-8">
        {features.map((f) => (
          <li key={f.title} className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
              <Image src={f.icon} width={34} height={34} alt="" />
            </div>
            <span className="text-lg font-semibold leading-7">{f.title}</span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
