// @ts-nocheck

import Image from "next/image";
import Link from "next/link";
export default function BottomBar() {
  return (
    <div className="w-full bg-[#FFE9E940] text-thispurple mt-20">
      <div className="flex justify-around py-20 items-center max-md:flex-col max-md:px-10">
        <div className="w-[410px] max-md:w-full">
          <div className="flex items-center gap-4 mb-6 max-md:justify-center">
            <Image src={"/logo.png"} height={1} width={72} alt="" />
            <div className="text-[30px] font-[600] max-md:text-[20px]">
              گروه کنکور هنر هانوس
            </div>
          </div>
          <div className="text-thislightpurple text-[25px] max-md:text-[18px] max-md:text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون
          </div>
        </div>
        <div className="flex gap-x-20 max-md:flex-col max-md:w-full max-md:my-10">
          <div>
            <LinkItems text="کنکور هنر" link="" />
            <LinkItems text="آزمون عملی" link="" />
            <LinkItems text="کلاس‌های ما" link="" />
            <LinkItems text="اساتید" link="" />
            <LinkItems text="مشاورین" link="" />
          </div>
          <div>
            <LinkItems text="رتبه های برتر" link="" />
            <LinkItems text="بلاگ" link="" />
            <LinkItems text="فروشگاه" link="" />
            <LinkItems text="درباره ما" link="" />
            <LinkItems text="تماس با ما" link="" />
          </div>
        </div>
        <div className="h-32 w-32 bg-thislightpurple rounded-lg"></div>
      </div>
      <div className="flex justify-center gap-7">
        <Link
          href={""}
          className="h-[60px] w-[60px] bg-[#4719591A] flex justify-center rounded-xl hover:bg-[#471959BF]"
        >
          <Image
            src={"/pictures/icons/envelope.svg"}
            height={1}
            priority={true}
            width={30}
            alt=""
          />
        </Link>
        <Link
          href={""}
          className="h-[60px] w-[60px] bg-[#4719591A] flex justify-center rounded-xl hover:bg-[#471959BF]"
        >
          <Image
            src={"/pictures/icons/instagram.svg"}
            height={1}
            priority={true}
            width={30}
            alt=""
          />
        </Link>
        <Link
          href={""}
          className="h-[60px] w-[60px] bg-[#4719591A] flex justify-center rounded-xl items-center hover:bg-[#471959BF]"
        >
          <Image
            src={"/pictures/icons/telegram.svg"}
            height={1}
            width={30}
            priority={true}
            alt=""
          />
        </Link>
      </div>
      <div className="flex flex-col items-center gap-y-5 py-12 text-[20px]">
        <div>شماره تماس: ۰۹۳۳۴۵۹۷۲۹۷</div>
        <div>Email: Hanus1398@gmail.com</div>
      </div>
      <div className="flex flex-col items-center gap-y-5 py-12 text-[20px]">
        <a
          referrerPolicy="origin"
          target="_blank"
          href="https://trustseal.enamad.ir/?id=540682&Code=MCWyIrmyfLuRju5BDDzmnUuC980z2TXg"
        >
          /* tslint:disable-next-line */
          <img
            referrerPolicy="origin"
            src="https://trustseal.enamad.ir/logo.aspx?id=540682&Code=MCWyIrmyfLuRju5BDDzmnUuC980z2TXg"
            alt=""
            style={{ cursor: "pointer" }}
            code="MCWyIrmyfLuRju5BDDzmnUuC980z2TXg"
          />
        </a>
      </div>
    </div>
  );
}
function LinkItems({ text, link }: { text: string; link: string }) {
  return (
    <Link
      href={link}
      className="flex items-center gap-2 text-[30px] max-md:text-[20px] text-thislightpurple hover:text-thispurple mb-2"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-thispurple"></div>
      {text}
    </Link>
  );
}
