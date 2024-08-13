import Link from "next/link";
import Image from "next/image";
export default function ClassWithTeacher({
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
        "flex flex-col gap-y-10 bg-thislightgreen rounded-2xl w-[48%] p-10  max-w-screen-xl mb-12 items-center text-thisdarkgreen"
      }
    >
      <Image
        className={"-mt-24"}
        src={imgsrc}
        height={300}
        width={300}
        alt=""
      />
      <div className="flex flex-col gap-3 items-center w-full">
        <div className="text-[40px] font-[600]">{title}</div>
        <div className="flex items-center justify-between w-full px-10">
          <div className="flex items-center gap-3">
            <div className="h-fit w-fit bg-[#ACC86680] rounded-full overflow-hidden">
              <Image src={tImgSrc} height={50} width={50} alt={tName} />
            </div>
            <span className="text-[25px] font-[600] w-fit">{tName}</span>
          </div>
          <Link
            href={tResumeLink}
            className="border border-thisdarkgreen text-[16px] px-5 py-0.5 h-fit rounded-full hover:bg-thisdarkgreen hover:text-thislightgreen"
          >
            رزومه استاد
          </Link>
        </div>
      </div>
      <div className="flex gap-5 items-center">
        <Image
          src={"/pictures/icons/clockgreen.svg"}
          width={30}
          height={30}
          alt=""
        />
        <div className="text-[25px] font-[500]">{hours}</div>
      </div>
      <div className="mt-3 flex gap-2 items-end">
        <span className="text-[50px] font-[700]  leading-7">{price}</span>
        <span className="text-[25px] font-[600] leading-3">تومان</span>
      </div>
      <Link
        className="text-[25px] font-[600] opacity-75 mt-3 underline"
        href={infoLink}
      >
        مشاهده اطلاعات بیشتر دوره
      </Link>
      <Link
        className="bg-thisdarkgreen px-6 rounded-2xl w-full text-thislightgreen h-[80px] flex justify-center items-center text-[30px] font-[600]"
        href={sabtNameLink}
      >
        ثبت‌نام کلاس
      </Link>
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
