import Image from "next/image";
import Link from "next/link";
import InfoBox from "../components/InfoBox";
export default function Page() {
  const ErtebatBaMoshaver = {
    link: "",
    name: "ارتباط با مشاور ",
  };
  const ChannelTelegram = {
    link: "https://google.com",
    name: "کانال تلگرام",
  };
  return (
    <div className="max-w-screen-xl px-10">
      <InfoBox
        title="پاسخگوی هانوس بفرمایید!"
        desc={
          <span className="opacity-50">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic00.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons
        primaryButton={ErtebatBaMoshaver}
        secondaryButton={ChannelTelegram}
        PictureLeft={false}
      />

      <div className="flex justify-between my-20">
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
            <div className="flex flex-col gap-4 mt-14 text-[30px] font-[600]">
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
      className="group flex bg-[#D18BFF1A] hover:bg-[#7DBEFF1A] w-[30%] h-[150px] items-center justify-around rounded-2xl px-5"
    >
      <div className="w-[90px] group-hover:w-[60px] group-hover:mt-[-150px]">
        <Image
          src={imgsrc}
          layout="responsive"
          width={100}
          height={100}
          alt=""
        />
      </div>
      <div className="w-[65%] group-hover:mr-[-50%]">
        <div className="font-[600] text-[30px] group-hover:opacity-50">
          {name}
        </div>
        <div className="text-[25px] h-0 overflow-hidden group-hover:h-fit">
          {address}
        </div>
      </div>
    </Link>
  );
}
function Point({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-6 items-end">
      <Image src={imgsrc} width={38} height={35} alt="" />
      <div className="text-[30px] font-[500]">{text}</div>
    </div>
  );
}
