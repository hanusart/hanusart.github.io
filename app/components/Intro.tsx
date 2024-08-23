import Image from "next/image";
export default function Intro() {
  return (
    <div className="max-md:hidden w-full bg-thispink text-thispurple text-[15px] font-[600] flex justify-center py-1">
      <div className="flex items-center justify-between h-[50px] px-10 w-full max-w-screen-xl">
        <div className="flex gap-2">
          <Image
            priority={true}
            src="/phone.svg"
            width={20}
            height={20}
            alt="Mail Icon"
          />
          <span>شماره تماس: ۰۹۳۳۴۵۹۷۲۹۷</span>
        </div>
        <div>گروه کنکور هنر هانوس</div>
        <div className="flex gap-2">
          <span>Email: Hanus1398@gmail.com</span>
          <Image
            priority={true}
            src="/mail.svg"
            width={20}
            height={20}
            alt="Mail Icon"
          />
        </div>
      </div>
    </div>
  );
}
