import InfoBox from "@/app/components/InfoBox";
import Image from "next/image";
import Link from "next/link";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import { ErtebatBaMoshaver, MoshaverRaigan, SabtNameClass } from "@/Data/buttonLinks";
export default function page() {
  return (
    <div className="max-w-[1200px] flex flex-col items-center scale-to-view">
      <InfoBox
        title={
          <>
            <div className="text-nowrap">ثبت نام کلاس کنکور عملی</div>
            <div className="text-nowrap">طراحی با تیم هانوس</div>
          </>
        }
        desc={
          <div className="opacity-50 w-[500px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic25.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={null}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      <ClassWithPoints
        title="کلاس طراحی هانوس / ویژه آزمون عملی"
        desc={
          "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic20.png"
        tName={"مدرس: نادر امیرخانی"}
        jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
        hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
        price={"۷/۵۰۰/۰۰۰"}
        sabtNameLink=""
        infoLink=""
        bgColor="bg-[#FAF3FF]"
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
