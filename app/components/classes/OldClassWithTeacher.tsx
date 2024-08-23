import Link from "next/link";
import Image from "next/image";
export default function OldClassWithTeacher({
  title,
  desc,
  imgsrc,
  tName,
  tResumeLink,
  tImgSrc,
  jalasat,
  hours,
  price,
  infoLink,
  sabtNameLink,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  tName: string;
  tResumeLink: string;
  tImgSrc: string;
  jalasat: string;
  hours: string;
  price: string;
  infoLink: string;
  sabtNameLink: string;
}) {
  return (
    <div
      className={
        "relative bg-thislightgreen w-full h-fit rounded-2xl flex px-10 py-20 max-w-screen-xl mb-12 items-center"
      }
    >
      <div className="flex flex-col text-right justify-around mx-10 min-h-[550px] text-thisdarkgreen">
        <div>
          <div className="text-[60px] font-[600]">{title}</div>
          <div className="text-[30px] mt-5 font-[400] w-[670px] opacity-50">
            {desc}
          </div>
        </div>
        <div className="mt-10">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="h-fit w-fit bg-[#ACC86680] rounded-full overflow-hidden">
                <Image
                  priority={true}
                  src={tImgSrc}
                  height={60}
                  width={60}
                  alt={tName}
                />
              </div>
              <span className="text-[25px] font-[600]">{tName}</span>
            </div>
            <Link
              href={tResumeLink}
              className="border border-thisdarkgreen px-5 py-0.5 h-fit rounded-full hover:bg-thisdarkgreen hover:text-thislightgreen"
            >
              رزومه استاد
            </Link>
          </div>
          <div className="mt-7 flex flex-col gap-2 mr-4">
            <Points text={jalasat} imgsrc={"/pictures/icons/clockgreen.svg"} />
            <Points text={hours} imgsrc="/pictures/icons/calendar.svg" />
          </div>
        </div>
        <div className="font-[600] mt-3 mb-40">
          <span className="text-[40px]">قیمت کلاس: </span>
          <span className="text-[60px]">{price}</span>
        </div>
        <div className="flex text-[30px] gap-5 font-[600] absolute bottom-20">
          <Link
            className="bg-thisdarkgreen px-6 rounded-2xl min-w-[480px] text-thislightgreen h-[80px] flex justify-center items-center"
            href={sabtNameLink}
          >
            ثبت‌نام کلاس
          </Link>
          <Link
            className="border-2 px-6 border-thisdarkgreen rounded-2xl min-w-[277px] h-[80px] flex  justify-center items-center "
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
        priority={true}
        alt=""
      />
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-5 items-center">
      <Image priority={true} src={imgsrc} width={30} height={30} alt="" />
      <div className="text-[25px] font-[500]">{text}</div>
    </div>
  );
}
