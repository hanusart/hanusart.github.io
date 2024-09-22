import Link from "next/link";
import Image from "next/image";
export default function RegisteredClass({
  title,
  desc,
  imgsrc,
  tName,
  tResumeLink,
  tImgSrc,
  jalasat,
  hours,
  classLink,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  tName: string;
  tResumeLink: string;
  tImgSrc: string;
  jalasat: string;
  hours: string;
  classLink: string;
}) {
  return (
    <div
      className={
        "bg-thislightgreen w-full h-fit rounded-2xl flex p-10 max-w-screen-xl mb-12 items-center max-md:p-5 max-md:py-0 max-md:flex-col-reverse max-md:justify-center max-md:mb-20"
      }
    >
      <div className="flex flex-col text-right gap-y-10 max-md:gap-y-5 md:mx-10 text-thisdarkgreen max-md:text-center">
        <div>
          <div className="text-[40px] font-[600] max-md:w-full max-md:text-[30px]">
            {title}
          </div>
          <div className="text-[25px] mt-5 font-[400] w-[430px] opacity-50 max-md:w-full max-md:mt-5 max-md:text-[18px]">
            {desc}
          </div>
        </div>
        <div className="flex items-center justify-between w-full max-md:px-0 max-md:flex-col">
          <div className="flex items-center gap-3">
            <div className="relative w-[50px] max-md:w-[40px] aspect-square bg-[#ACC86680] rounded-full overflow-hidden">
              <Image priority={true} src={tImgSrc} fill alt={tName} />
            </div>
            <span className="text-[25px] font-[600] w-fit max-md:text-[18px]">
              {tName}
            </span>
          </div>
          <Link
            href={tResumeLink}
            className="max-md:hidden border border-thisdarkgreen text-[16px] px-5 py-0.5 h-fit rounded-full hover:bg-thisdarkgreen hover:text-thislightgreen max-md:"
          >
            رزومه استاد
          </Link>
        </div>
        <div className="flex gap-6 max-md:flex-col max-md:gap-2 w-full max-md:px-5">
          <Points text={jalasat} imgsrc={"/pictures/icons/clockgreen.svg"} />
          <Points text={hours} imgsrc="/pictures/icons/calendar.svg" />
        </div>
        <div className="flex gap-5 font-[600]">
          <Link
            className="bg-thisdarkgreen px-6 rounded-xl w-[320px] text-thislightgreen h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit max-md:mb-5 py-4 text-[25px] max-md:text-[18px]"
            href={classLink}
          >
            لینک ورود به کلاس
          </Link>
        </div>
      </div>
      <div className="-ml-32 h-[400px] aspect-square relative max-md:m-0 max-md:h-[200px] max-md:-mt-[15dvw] max-md:mb-5">
        <Image priority={true} src={imgsrc} fill alt="" className="object-contain" />
      </div>
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-2 items-center">
      <Image
        priority={true}
        src={imgsrc}
        width={20}
        height={20}
        alt=""
        className="opacity-50"
      />
      <div className="text-[20px] font-[500] text-nowrap max-md:text-[15px]">
        {text}
      </div>
    </div>
  );
}
