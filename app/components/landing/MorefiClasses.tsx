import Image from "next/image";
import Link from "next/link";
export default function MorefiClasses() {
  return (
    <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center text-center max-md:px-5 max-md:mt-0">
      <div className="text-[48px] font-[600] max-md:text-[32px]">
        معرفی کلاس های هانوس
      </div>
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 max-md:w-full max-md:text-[20px]">
        مجموعه‌ی هانوس، کلاس‌های آموزشی را با بهترین اساتید به همراه روش‌های
        نوین آموزشی در اختیار شما قرار می‌دهد.
</div>
      <div className="flex flex-wrap justify-between w-full mt-12 gap-y-5">
        <Classes
          text={"درک عمومی هنر"}
          imgsrc="/pictures/classes/darkhonar.png"
        />
        <Classes
          text={"خلاقیت تصویری"}
          imgsrc="/pictures/classes/tasviri.png"
        />
        <Classes
          text={"خلاقیت نمایشی"}
          imgsrc="/pictures/classes/namayeshi.png"
        />
        <Classes text={"ریاضی و فیزیک"} imgsrc="/pictures/classes/riazi.png" />
      </div>
    </div>
  );
}

function Classes({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <Link
      href={"https://t.me/hanus_art"}
      target="_blank"
      className="text-thislightpurple hover:text-thispurple max-md:w-[45%]"
    >
      <div className="p-5 bg-thisextralightpurple rounded-2xl hover:bg-thispink hover:rounded-full transition-all duration-500">
        <Image priority={true} src={imgsrc} height={225} width={225} alt="" />
      </div>
      <div className="text-[30px] mt-5 font-[600] max-md:text-[20px]">
        {text}
      </div>
    </Link>
  );
}
