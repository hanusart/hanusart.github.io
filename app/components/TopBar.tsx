import Image from "next/image";
import { ChannelTelegram, MoshaverRaigan } from "@/Data/buttonLinks";

export default function TopBar() {
  return (
    <div className="w-full flex justify-center">
      <div className="flex text-thispurple gap-6 w-full max-w-screen-xl items-center justify-between px-10 max-md:px-5 my-10 max-md:flex-col">
        <div className="flex items-center gap-4">
          <Image
            priority={true}
            src={"/logo.png"}
            height={80}
            width={80}
            alt="hanus logo"
          />
          <div className="text-[30px] font-[600] max-md:text-[22px]">
            گروه کنکور هنر هانوس
          </div>
        </div>
        <div className="flex gap-6 text-[20px] font-[600] max-md:text-[16px] max-md:gap-3">
          <a
            href={MoshaverRaigan.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center border border-thispurple rounded-2xl w-[175px] h-[64px] max-md:w-[150px] max-md:h-[52px]"
          >
            {MoshaverRaigan.name}
          </a>
          <a
            href={ChannelTelegram.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-thispink rounded-2xl w-[175px] h-[64px] max-md:w-[150px] max-md:h-[52px]"
          >
            {ChannelTelegram.name}
          </a>
        </div>
      </div>
    </div>
  );
}
