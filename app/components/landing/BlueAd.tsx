import Image from "next/image";
import Link from "next/link";
import { DarbareMa, MoshaverRaigan } from "@/Data/buttonLinks";
export default function BlueAd() {
  return (
    <div className="flex w-full mt-20 max-w-screen-xl bg-thislightblue px-10 py-20 rounded-2xl align-middle justify-around max-md:flex-col items-center max-md:py-10">
      <div className="relative w-[360px] aspect-square max-md:w-[80%] -mt-10 -mb-10">
        <Image
          className="max-md:-mt-20 object-contain"
          src={"/computerworker.png"}
          priority={true}
          fill
          alt=""
        />
      </div>
      <div className="flex flex-col gap-16 w-[512px] justify-between max-md:w-full">
        <div className="text-[30px] text-right font-[500] max-md:text-[20px] max-md:text-center">
          تیم مشاوران ما آماده‌اند تا شما را به‌صورت شخصی و با توجه به شرایطتان در
          انتخاب منابع درست، شیوه‌ی مطالعه‌ی دروس کنکور هنر و تکنیک‌های موفقیت
          راهنمایی کنند.
</div>
        <div className="flex text-[30px] gap-x-5 gap-y-2 font-[600] max-md:text-[20px] max-md:flex-col text-nowrap">
          <Link
            className="bg-thispurple px-6 rounded-xl w-[320px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
            href={MoshaverRaigan.link}
          >
            {MoshaverRaigan.name}
          </Link>
          <Link
            className="border-2 px-6 border-thispurple rounded-xl w-[210px] h-[80px] flex  justify-center items-center max-md:w-full max-md:h-fit py-3"
            href={DarbareMa.link}
          >
            {DarbareMa.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
