import Image from "next/image";
import Link from "next/link";
export default function NoInformation() {
  return (
    <div className="w-full flex flex-col gap-y-10 justify-center items-center h-[90%] mt-20">
      <div className="text-[#47195980] text-[30px] font-[600] w-[600px] text-center max-md:w-full max-md:text-[20px] px-3">
        لطفا اطلاعات ثبت نام خود را جهت کمک به تیم مشاوره هانوس تکمیل کنید
      </div>
      <div className="h-[280px] relative aspect-square max-md:w-[180px]">
        <Image
          priority={true}
          src={"/pictures/profile/noinfo.png"}
          fill
          alt=""
          className="object-contain"
        />
      </div>
      <Link
        className={` max-md:w-full max-md:h-fit py-4 max-md:text-[18px] bg-thispurple px-6 rounded-2xl h-[80px] w-[483px] flex justify-center items-center text-thispink text-[30px] font-[600]`}
        href={"/signup"}
      >
        ویرایش اطلاعات
      </Link>
    </div>
  );
}
