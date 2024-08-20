import Image from "next/image";
import Link from "next/link";
import InfoBox from "../components/InfoBox";
import { ErtebatBaMoshaver, ChannelTelegram } from "@/Data/buttonLinks";
import LoremDesc from "@/app/components/LoremDesc";
export default function Page() {
  return (
    <div className="w-full">
      <InfoBox
        title="پاسخگوی هانوس بفرمایید!"
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic00.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons
        primaryButton={ErtebatBaMoshaver}
        secondaryButton={ChannelTelegram}
        PictureLeft={false}
      />

      <div className="flex justify-between my-20 max-md:flex-col gap-y-4 max-md:-mt-10">
        <ContactCard
          name="ایمیل"
          imgsrc="/email-buble.png"
          address="Hanus.artschool"
          link=""
        />
        <ContactCard
          name="اینستاگرام"
          imgsrc="/instagram-buble.png"
          address="Hanus.artschool"
          link=""
        />
        <ContactCard
          name="تلگرام"
          imgsrc="/telegram-buble.png"
          address="Hanus.artschool"
          link=""
        />
      </div>

      <InfoBox
        title="مشاوره رایگان هانوس"
        desc={
          <>
            <span className="text-[#47195980]">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطر آن چنان که لازم است
            </span>
            <div className="flex flex-col gap-4 mt-14 font-[600] max-md:gap-2 max-md:mb-2">
              <Point
                text="شماره تماس: ۰۹۳۳۴۵۹۷۲۹۷ "
                imgsrc="pictures/icons/phone.svg"
              />
              <Point
                text="زمان پاسخگویی: ۸ الی ۱۷"
                imgsrc="pictures/icons/clock.svg"
              />
            </div>
          </>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic19.png"
        bgColor="bg-[#FAFFF0]"
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
        PictureLeft={true}
      />
    </div>
  );
}
function ContactCard({
  imgsrc,
  link,
  name,
  address,
}: {
  imgsrc: string;
  link: string;
  name: string;
  address: string;
}) {
  return (
    <Link
      href={link}
      className="group flex bg-[#D18BFF1A] hover:bg-[#7DBEFF1A] w-[30%] h-[150px] items-center justify-around rounded-2xl px-5 max-md:w-full max-md:h-[100px]"
    >
      <div className="relative w-[90px] aspect-square group-hover:w-[60px] md:group-hover:mt-[-150px] max-md:w-[60px]">
        <Image
        priority={true}
          src={imgsrc}
          fill
          alt=""
        />
      </div>
      <div className="w-[65%] md:group-hover:mr-[-50%]">
        <div className="font-[600] text-[30px] group-hover:opacity-50 max-md:opacity-50 max-md:text-[20px]">
          {name}
        </div>
        <div className="text-[25px] h-0 overflow-hidden  group-hover:h-fit max-md:h-fit max-md:text-[16px]">
          {address}
        </div>
      </div>
    </Link>
  );
}
function Point({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-6 items-end max-md:gap-3 ">
      <div className="h-[35px] aspect-square relative max-md:h-[20px] max-md:mb-1">
        <Image  priority={true} src={imgsrc} fill objectFit="contain" alt="" />
      </div>
      <div className="text-[30px] font-[500] max-md:text-[20px]">{text}</div>
    </div>
  );
}
