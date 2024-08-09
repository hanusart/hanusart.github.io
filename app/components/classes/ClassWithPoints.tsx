import Link from "next/link";
import Image from "next/image";
export default function ClassWithPoints({
  title,
  desc,
  imgsrc,
  tName,
  jalasat,
  hours,
  price,
  infoLink,
  sabtNameLink,
  bgColor,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  tName: string;
  jalasat: string;
  hours: string;
  price: string;
  infoLink: string;
  sabtNameLink: string;
  bgColor: string;
}) {
  return (
    <div
      className={`relative w-full h-fit rounded-2xl flex px-10 py-20 max-w-screen-xl items-center ${bgColor}`}
    >
      <div className="flex flex-col text-right justify-around mx-10 min-h-[550px]">
        <div>
          <div className="absolute text-[60px] font-[600] text-nowrap top-20">{title}</div>
          <div className="text-[30px] font-[400] w-[620px] opacity-50 mt-32">
            {desc}
          </div>
        </div>
        <div className="mt-10">
          <div className="flex flex-col gap-2 mr-4">
            <Points text={tName} imgsrc={"/pictures/icons/teacher.svg"} />
            <Points text={jalasat} imgsrc={"/pictures/icons/clock.svg"} />
            <Points text={hours} imgsrc="/pictures/icons/calendarpurple.svg" />
            <Points
              text={"پشتیبانی کامل برای اطمینان خاطر هنرجویان"}
              imgsrc="/pictures/icons/userheadset.svg"
            />
          </div>
        </div>
        <div className="font-[600] mt-10 mb-32">
          <span className="text-[40px]">قیمت کلاس: </span>
          <span className="text-[60px]">{price}</span>
        </div>
        <div className="flex text-[30px] gap-5 font-[600] absolute bottom-20">
          <Link
            className="bg-thispurple px-6 rounded-2xl min-w-[480px] text-thispink h-[80px] flex justify-center items-center"
            href={sabtNameLink}
          >
            ثبت‌نام کلاس
          </Link>
          <Link
            className="border-2 px-6 border-thispurple rounded-2xl min-w-[277px] h-[80px] flex  justify-center items-center "
            href={infoLink}
          >
            اطلاعات بیشتر
          </Link>
        </div>
      </div>
      <Image
        className={"-ml-20"}
        src={imgsrc}
        height={460}
        width={580}
        alt=""
      />
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-5 items-center">
      <Image src={imgsrc} width={30} height={30} alt="" />
      <div className="text-[25px] font-[500]">{text}</div>
    </div>
  );
}
