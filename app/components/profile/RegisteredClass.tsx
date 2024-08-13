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
        "bg-thislightgreen w-full h-fit rounded-2xl flex px-10 py-10 max-w-screen-xl mb-12 items-center"
      }
    >
      <div className="flex flex-col text-right justify-around mx-10 min-h-[550px] text-thisdarkgreen">
        <div>
          <div className="text-[40px] font-[600]">{title}</div>
          <div className="text-[25px] mt-5 font-[400] w-[430px] opacity-50">
            {desc}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="h-fit w-fit bg-[#ACC86680] rounded-full overflow-hidden">
                <Image src={tImgSrc} height={50} width={50} alt={tName} />
              </div>
              <span className="text-[25px] font-[600] text-nowrap">
                {tName}
              </span>
            </div>
            <Link
              href={tResumeLink}
              className="border border-thisdarkgreen px-5 py-0.5 h-fit rounded-full text-[16px] hover:bg-thisdarkgreen hover:text-thislightgreen"
            >
              رزومه استاد
            </Link>
          </div>
          <div className="mt-7 flex gap-6">
            <Points text={jalasat} imgsrc={"/pictures/icons/clockgreen.svg"} />
            <Points text={hours} imgsrc="/pictures/icons/calendar.svg" />
          </div>
        </div>

        <div className="flex gap-5 font-[600]">
          <Link
            className="bg-thisdarkgreen px-6 rounded-2xl w-full text-[25px] text-thislightgreen h-[80px] flex justify-center items-center"
            href={classLink}
          >
            لینک ورود به کلاس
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
    <div className="flex gap-2 items-center">
      <Image
        src={imgsrc}
        width={20}
        height={20}
        alt=""
        className="opacity-50"
      />
      <div className="text-[20px] font-[500] text-nowrap">{text}</div>
    </div>
  );
}
