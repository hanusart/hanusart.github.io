import Image from "next/image";
import Container from "./ui/Container";
import { Wave } from "./ui/Doodles";
import { navItems, site } from "@/data/site";

const socials = [
  { href: site.telegram, icon: "/icons/telegram.svg", label: "تلگرام" },
  { href: site.instagram, icon: "/icons/instagram.svg", label: "اینستاگرام" },
  { href: `mailto:${site.email}`, icon: "/icons/envelope.svg", label: "ایمیل" },
];

export default function SiteFooter() {
  return (
    <footer className="relative mt-32 bg-brand-dark text-white">
      <Wave className="absolute -top-[59px] h-[60px] w-full text-brand-dark" />
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-1.5">
              <Image src="/img/logo.webp" width={44} height={44} alt="" />
            </div>
            <span className="text-xl font-black">{site.name}</span>
          </div>
          <p className="mt-5 leading-8 text-white/70">
            ماموریت ما ارائه‌ی تمامی خدماتی است که در سال کنکور هنر به آن نیاز
            دارید؛ از محتوای آموزشی باکیفیت تا مشاوره و برنامه‌ریزی تا روز کنکور.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold">دسترسی سریع</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-white/70">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold">ارتباط با ما</h3>
          <ul className="mt-4 space-y-3 text-white/70">
            <li>
              شماره تماس:{" "}
              <a href={`tel:${site.phone}`} className="hover:text-white" dir="ltr">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              ایمیل:{" "}
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-white transition hover:-translate-y-0.5 hover:bg-lime"
              >
                <Image src={s.icon} width={22} height={22} alt="" />
              </a>
            ))}
          </div>
          <a
            href={site.enamad.href}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="origin"
            className="mt-6 inline-block rounded-xl bg-white p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.enamad.img}
              referrerPolicy="origin"
              alt="نماد اعتماد الکترونیکی"
              width={90}
              height={90}
            />
          </a>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date())} {site.name}
      </div>
    </footer>
  );
}
