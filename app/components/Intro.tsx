import Image from "next/image";
export default function Intro() {
  return (
    <div className="max-md:hidden w-full bg-thispink text-thispurple text-[15px] font-[600] flex justify-center py-1">
      <div className="flex items-center justify-between h-[50px] px-10 w-full max-w-screen-xl">
        <div className="flex gap-2 items-center">
          <span>Telegram: Hanus_art</span>
          <Image
            priority={true}
            src="/icons/telegram_icon.svg"
            width={25}
            height={25}
            alt="Mail Icon"
          />
        </div>
        <div>گروه کنکور هنر هانوس</div>
        <div className="flex gap-2 items-center">
          <span>Instagram: Hanus.artschool</span>
          <Image
            priority={true}
            src="/icons/instagram_icon.svg"
            width={25}
            height={25}
            alt="Mail Icon"
          />
        </div>
      </div>
    </div>
  );
}
