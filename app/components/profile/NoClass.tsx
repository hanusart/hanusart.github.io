import Image from "next/image";
import Link from "next/link";
export default function NoClass() {
  return (
    <div className="w-full flex flex-col gap-y-10 justify-center items-center h-[90%] mt-20">
      <div className="text-[#47195980] text-[30px] font-[600]">
        شما هنوز در دوره ای ثبت نام نکرده اید
      </div>
      <Image
        src={"/pictures/profile/noclass.png"}
        height={280}
        width={280}
        alt=""
      />
      <Link
        className={`bg-thispurple px-6 rounded-2xl h-[80px] w-[483px] flex justify-center items-center text-thispink text-[30px] font-[600]`}
        href={"/classes/offline"}
      >
        ورود به دوره‌ها
      </Link>
    </div>
  );
}
