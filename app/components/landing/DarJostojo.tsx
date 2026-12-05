import Image from "next/image";
import Link from "next/link";
import { MoshaverRaigan, SabtName } from "@/Data/buttonLinks";
export default function DarJostojo() {
  return (
    <div className="bg-[#FFE7EF80] w-full rounded-2xl flex px-10 max-md:px-7 py-10 max-w-screen-xl items-center max-md:py-0 max-md:pb-7 max-md:flex-col-reverse max-md:justify-center max-md:mb-20">
      <div className="flex flex-col text-right mx-10  max-md:text-center w-[655px] max-md:w-full max-md:mx-0">
        <div>
          <div className="text-[60px] font-[600] w-full max-md:text-[30px] ">
            هانوس در جست و جوی هنرمندان آینده
          </div>
          <div className="text-[30px] mt-8 max-md:mt-5 font-[400] max-md:text-[18px]">
            <div className="opacity-50 w-[500px] max-md:w-full">
              ما تیمی از متخصصان و علاقه‌مندان به هنر هستیم که با هدف کمک به
              داوطلبان کنکور هنر گرد هم آمده‌ایم تا مسیر شما هموارتر از آن چیزی
              شود که فکرش را می‌کنید.
            </div>
          </div>
        </div>
        <div className="flex text-[30px] gap-x-5 gap-y-2 font-[600] mt-10 max-md:text-[20px] max-md:flex-col text-nowrap">
          <Link
            className="bg-thispurple px-6 rounded-xl w-[320px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
            href={SabtName.link}
          >
            {SabtName.name}
          </Link>
          <Link
            className="border-2 px-6 border-thispurple rounded-xl w-[210px] h-[80px] flex  justify-center items-center max-md:w-full max-md:h-fit py-3"
            href={MoshaverRaigan.link}
          >
            {MoshaverRaigan.name}
          </Link>
        </div>
      </div>
      <div className="-ml-32 w-[612px] aspect-square relative max-md:m-0 max-md:w-[80dvw] max-md:-mt-[15dvw]">
        <Image
          priority={true}
          src={"/pictures/InfoBoxPic/study.png"}
          fill
          alt=""
          className="object-contain"
        />
      </div>
    </div>
  );
}
