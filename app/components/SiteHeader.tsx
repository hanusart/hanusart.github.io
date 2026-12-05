import Image from "next/image";
import ButtonLink from "./ui/ButtonLink";
import Container from "./ui/Container";
import { navItems, site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-white/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#" className="flex items-center gap-3">
          <Image src="/img/logo.webp" width={48} height={48} alt="لوگوی هانوس" priority />
          <span className="text-lg font-bold md:text-xl">
            <span className="sm:hidden">{site.shortName}</span>
            <span className="hidden sm:inline">{site.name}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-[15px] font-medium lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-brand/75 hover:text-brand">
              {item.label}
            </a>
          ))}
        </nav>
        <ButtonLink href={site.telegram} className="whitespace-nowrap !px-4 !py-2 !text-sm md:!text-base">
          مشاوره رایگان
        </ButtonLink>
      </Container>
      <nav className="no-scrollbar flex gap-5 overflow-x-auto border-t border-brand/5 px-5 py-2 text-sm font-medium lg:hidden">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="whitespace-nowrap text-brand/75">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
