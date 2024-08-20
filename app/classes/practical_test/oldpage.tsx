import InfoBox from "@/app/components/InfoBox";
import Image from "next/image";
import Link from "next/link";
import {
  ErtebatBaMoshaver,
  SabtNameClass,
} from "@/Data/buttonLinks";
export default function page() {
  return (
    <div className="max-w-[1200px] flex flex-col items-center scale-to-view">
      <InfoBox
        title={
          <>
            <div>ثبت نام کلاس های</div>
            <div className="text-nowrap">کنکور عملی با تیم هانوس</div>
          </>
        }
        desc={
          <div className="opacity-50 w-[500px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic20.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={SabtNameClass}
        secondaryButton={ErtebatBaMoshaver}
        PictureLeft={false}
      />
      <div className="bg-[#F2F8FF] w-dvw flex justify-center mb-12">
        <div
          className={
            "w-full h-fit rounded-2xl flex px-10 py-20 max-w-screen-xl mb-12 items-center"
          }
        >
          <Image
          priority={true}
            className={"-mr-20"}
            src="/pictures/InfoBoxPic/InfoBoxPic22.png"
            height={460}
            width={580}
            alt=""
          />
          <div className="flex flex-col text-right justify-around mx-10 min-h-[550px]">
            <div>
              <div className="text-[60px] font-[600] text-nowrap">
                آشنایی با کلاس کنکور عملی هانوس
              </div>
              <div className="text-[30px] mt-5 font-[400] w-[670px] opacity-50">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است. 
              </div>
            </div>
            <div className="mt-10">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="h-fit w-fit bg-[#BEE1FF] rounded-full overflow-hidden">
                    <Image
                    priority={true}
                      src="/pictures/moshavers/nader.png"
                      height={60}
                      width={60}
                      alt=""
                    />
                  </div>
                  <span className="text-[25px] font-[600]">
                    مدرس: نادر امیرخانی
                  </span>
                </div>
                <Link
                  href=""
                  className="border border-thispurple px-5 py-0.5 h-fit rounded-full hover:bg-thispurple hover:text-thispink"
                >
                  رزومه استاد
                </Link>
              </div>
              <div className="mt-7 flex flex-col gap-2 mr-4">
                <Points
                  text={"تعداد جلسات : ۱۰۰ جلسه"}
                  imgsrc={"/pictures/icons/clock.svg"}
                />
                <Points
                  text={"۳۰۰ ساعت آموزش مفید و کاربردی"}
                  imgsrc="/pictures/icons/calendarpurple.svg"
                />
              </div>
            </div>
            <div className="font-[600] mt-3 mb-20">
              <span className="text-[40px]">قیمت کلاس: </span>
              <span className="text-[60px]"> ۳/۵۰۰/۰۰۰</span>
            </div>
            <div className="flex text-[30px] gap-5 font-[600]">
              <Link
                className="bg-thispurple px-6 rounded-2xl min-w-[349px] text-thispink h-[80px] flex justify-center items-center"
                href={""}
              >
                خرید کلاس طراحی
              </Link>
              <Link
                className="border-2 px-6 border-thispurple rounded-2xl min-w-[277px] h-[80px] flex  justify-center items-center "
                href={""}
              >
                اطلاعات بیشتر
              </Link>
            </div>
          </div>
        </div>
      </div>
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
