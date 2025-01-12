"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function AddressBar() {
  const pathname = usePathname();
  console.log(pathname);
  const names = [
    { path: "/", name: "خانه" },
    { path: "/konkour", name: "کنکور هنر" },
    { path: "/register", name: "ثبت‌نام" },
    { path: "/test", name: "آزمون عملی" },
    { path: "/classes", name: "کلاس‌های ما" },
    { path: "/advising", name: "مشاوره و برنامه‌ریزی" },
    { path: "/ranks", name: "رتبه‌های برتر" },
    { path: "/blog", name: "بلاگ" },
    { path: "/store", name: "فروشگاه" },
    { path: "/about", name: "درباره ‌ما" },
    { path: "/contact", name: "تماس با ما" },
    { path: "/classes/online", name: "کلاس‌های آنلاین" },
    { path: "/classes/offline", name: "کلاس‌های آفلاین" },
    { path: "/classes/practical_test", name: "کلاس‌های آزمون عملی" },
    { path: "/classes/teachers", name: "معرفی اساتید" },
    { path: "/advising/introductions", name: "معرفی تیم مشاوره" },
  ];
  const elements: any[] = [];
  names.forEach((name) => {
    if (pathname.includes(name.path)) {
      elements.push(
        <Link
          key={name.path}
          className="pr-5 mr-5 hover:text-thispurple"
          href={name.path}
        >
          {name.name}
        </Link>
      );
    }
  });
  return (
    <>
      {pathname != "/" ? (
        <div className="w-full max-w-screen-xl mt-10 px-5 md:px-10">
          <div className="bg-[#47195908] text-[#47195980] md:text-[20px] py-4 md:py-7 rounded-2xl flex flex-wrap gap-y-3 divide-[#47195980] divide-x divide-x-reverse leading-5">
            {elements}
          </div>
        </div>
      ) : null}
    </>
  );
}
