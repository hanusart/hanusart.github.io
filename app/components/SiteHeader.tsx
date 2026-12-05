import Image from "next/image";
import ButtonLink from "./ui/ButtonLink";
import { navItems, site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border-2 border-brand/10 bg-white/80 shadow-soft backdrop-blur-md">
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <Image src="/img/logo.webp" width={42} height={42} alt="لوگوی هانوس" priority />
            <span className="text-lg font-black md:text-xl">
              <span className="sm:hidden">{site.shortName}</span>
              <span className="hidden sm:inline">{site.name}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 text-[15px] font-semibold lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-brand/75 transition hover:bg-blush hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ButtonLink href={site.telegram} className="!rounded-xl !px-4 !py-2 !text-sm md:!text-base">
            مشاوره رایگان
          </ButtonLink>
        </div>
        <nav className="no-scrollbar flex gap-4 overflow-x-auto border-t border-brand/5 px-4 py-2 text-sm font-semibold lg:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap text-brand/70">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
