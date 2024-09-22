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
        desc={
          <>
            <LoremDesc />
            <div className="flex flex-col h-fit gap-y-10 md:w-[700px] mt-10">
              <div className="w-[525px] text-[25px] font-[500] max-md:text-center max-md:w-full max-md:text-[18px]">
                برای درخواست مشاوره از تیم هانوس شماره تماس خود را وارد کنید.
                اپراتور های ما در سریع ترین زمان ممکن با شما تماس خواهند گرفت.
              </div>
              <div className="flex gap-5 w-full justify-center max-md:flex-col">
                <input
                  className="w-full py-5 #4719591A bg-[#4719591A]"
                  type="number"
                  name="phone"
                  id=""
                />
                <button className="bg-thispurple text-[#FFE7EF] rounded-xl px-8 text-[30px] py-3 max-md:text-[20px]">
                  ثبت‌شماره
                </button>
              </div>
            </div>
          </>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic00.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons
        primaryButton={null}
        secondaryButton={null}
        PictureLeft={false}
      />

      <div className="flex flex-col gap-y-10 max-md:gap-y-5 my-20">
        <div className="flex justify-between max-md:flex-col gap-y-4 gap-x-10 w-full">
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
        <div className="flex justify-between gap-y-4 gap-x-10 w-full max-md:hidden">
          <ContactCard2
            name="پیام رسان ایتا"
            imgsrc="/eitaa.png"
            address="Hanus_art"
            link=""
          />
          <ContactCard2
            name="پیام رسان روبیکا"
            imgsrc="/rubika.png"
            address="Hanus_art"
            link=""
          />
        </div>
        <div className="flex justify-between max-md:flex-col gap-y-4 gap-x-10 w-full md:hidden">
          <ContactCard
            name="پیام رسان ایتا"
            imgsrc="/eitaa.png"
            address="Hanus_art"
            link=""
          />
          <ContactCard
            name="پیام رسان روبیکا"
            imgsrc="/rubika.png"
            address="Hanus_art"
            link=""
          />
        </div>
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
      className="group flex bg-[#D18BFF1A] hover:bg-[#7DBEFF1A] w-full h-[150px] items-center justify-around rounded-2xl px-5 max-md:w-full max-md:h-[100px]"
    >
      <div className="relative w-[90px] aspect-square group-hover:w-[60px] md:group-hover:mt-[-150px] max-md:w-[60px]">
        <Image priority={true} src={imgsrc} fill alt="" className="object-contain" />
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
function ContactCard2({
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
      className="group flex bg-[#FFE7EF80] hover:bg-[#7DBEFF1A] w-full h-[150px] items-center justify-around rounded-2xl px-5 max-md:w-full max-md:h-[100px]"
    >
      <div className="relative w-[80px] aspect-square">
        <Image
          priority={true}
          src={imgsrc}
          fill
          alt=""
          className="object-contain"
        />
      </div>
      <div className="flex justify-between items-center w-[80%]">
        <div className="font-[600] text-[30px] md:mr-2">{name}</div>
        <div className="text-[25px] font-[600] md:ml-5">{address}</div>
      </div>
    </Link>
  );
}
function Point({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-6 items-end max-md:gap-3 ">
      <div className="h-[35px] aspect-square relative max-md:h-[20px] max-md:mb-1">
        <Image
          priority={true}
          src={imgsrc}
          fill
          className="object-contain"
          alt=""
        />
      </div>
      <div className="text-[30px] font-[500] max-md:text-[20px]">{text}</div>
    </div>
  );
}
