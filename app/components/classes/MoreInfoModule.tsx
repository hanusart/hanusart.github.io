import Image from "next/image";
import Link from "next/link";
export default function MoreInfoModule({
  title,
  desc,
  imgsrc,
  tName,
  jalasat,
  hours,
  price,
  sabtNameLink,
  support,
  colorCode,
  closeFunc,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  tName: string;
  jalasat: string;
  hours: string;
  price: string;
  sabtNameLink: string;
  support: string;
  colorCode: string;
  closeFunc: any;
}) {
  return (
    <div className="h-screen w-screen fixed bg-thislightpurple z-40 top-0 right-0 flex items-center justify-center md:px-10 px-2 md:pt-52 md:pb-10 py-10">
      <div className="w-full  overflow-y-scroll max-w-screen-lg bg-white rounded-2xl no-scrollbar">
        <div className={`${colorCode}`}>
          <div
            className="sticky w-9 max-sm:w-6 aspect-square z-50 top-3 mx-3 flex cursor-pointer"
            onClick={() => {
              closeFunc();
            }}
          >
            <Image
              priority={true}
              src={"/Close-Outline.svg"}
              fill
              alt=""
              className="object-contain"
            />
          </div>
          <div
            className={`w-full h-full rounded-2xl flex items-center flex-col`}
          >
            <div className="flex flex-col text-right w-full h-full justify-between p-5">
              <div className="md:px-10 px-2 flex flex-col items-end">
                <div className="w-[300px] max-md:w-[150px] max-sm:w-[120px] aspect-square absolute md:-mt-64 -mt-20 max-sm:left-7 z-50 drop-shadow-2xl">
                  <Image
                    priority={true}
                    src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
                    fill
                    alt=""
                    className="object-contain"
                  />
                </div>
                <div className="text-[60px] font-[600] max-md:text-[24px] w-full mt-12 mb-5 max-sm:text-center">
                  {title}
                </div>
                <div className="text-[24px] font-[400] opacity-50 max-md:text-[16px] w-full max-sm:text-center">
                  {desc}
                </div>
                <div className="w-full flex flex-col gap-2 mr-4 mt-5">
                  <Points text={tName} imgsrc={"/pictures/icons/teacher.svg"} />
                  <Points text={jalasat} imgsrc={"/pictures/icons/clock.svg"} />
                  <Points
                    text={hours}
                    imgsrc="/pictures/icons/calendarpurple.svg"
                  />
                  <Points
                    text={support}
                    imgsrc="/pictures/icons/userheadset.svg"
                  />
                </div>
              </div>

              <div>
                <div className="w-full flex gap-2 md:items-end max-md:items-center justify-between md:my-14 my-10 md:px-10 px-2 max-md:flex-col max-md:gap-5">
                  <div className="text-[40px] font-[700] max-md:hidden">
                    قیمت پکیج
                  </div>
                  <div className="flex gap-2 items-end">
                    <span className="text-[50px] font-[700]  leading-7 max-md:text-[35px] max-sm:text-[25px] max-md:leading-5">
                      {price}
                    </span>
                    <span className="text-[25px] font-[600] leading-3 max-md:text-[20px] max-sm:text-[16px]">
                      تومان
                    </span>
                  </div>
                </div>
                <Link
                  className="bg-thispurple px-6 rounded-xl text-thispink flex justify-center items-center w-full h-fit py-4 md:text-[30px]"
                  href={""}
                >
                  ثبت‌نام کلاس
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex items-start gap-5 mt-5 max-md:mt-3 max-md:gap-3">
      <div className="h-8 max-md:h-5 max-md:mt-0.5 aspect-square relative">
        <Image priority={true} src={imgsrc} fill alt="" />
      </div>
      <div className="text-[22px] leading-8 font-[500] max-md:text-[16px] max-md:leading-6">
        {text}
      </div>
    </div>
  );
}
