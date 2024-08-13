import ClassWithTeacher from "@/app/components/classes/ClassWithTeacher";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import InfoBox from "@/app/components/InfoBox";
import { MoshaverRaigan } from "@/Data/buttonLinks";
export default function page() {
  return (
    <div className="max-w-[1200px] flex flex-col items-center scale-to-view">
      <InfoBox
        title={
          <>
            <div>ثبت نام کلاس های آفلاین</div>
            <div>کنکور هنر با تیم هانوس</div>
          </>
        }
        desc={
          <div className="opacity-50 w-[500px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic10.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={null}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      <div className="bg-[#F2F8FF] w-dvw flex justify-center mb-12">
        <ClassWithPoints
          title="پکیج صفر تا صد کنکور هنر"
          desc={
            "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
          }
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic21.png"
          tName={"تدریس جلسات توسط مدرسین برتر کنکور هنر"}
          jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
          hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
          price={"۷/۵۰۰/۰۰۰"}
          sabtNameLink=""
          infoLink=""
          bgColor="bg-[#F2F8FF]"
        />
      </div>
      <div className="w-full flex flex-wrap justify-between pt-20 gap-y-10">
        <ClassWithTeacher
          title="درک عمومی ریاضی فیزیک"
          desc={
            "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
          }
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic16.png"
          tName={"مدرس: دانیال قزوینیان"}
          tResumeLink={""}
          tImgSrc={"/pictures/teachers/danial.png"}
          jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
          hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
          price={"۳/۵۰۰/۰۰۰"}
          sabtNameLink=""
          infoLink=""
        />
        <ClassWithTeacher
          title="درک عمومی هنر"
          desc={
            "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
          }
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic13.png"
          tName={"مدرس: روژینا آزادی"}
          tResumeLink={""}
          tImgSrc={"/pictures/teachers/rojina.png"}
          jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
          hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
          price={"۳/۵۰۰/۰۰۰"}
          sabtNameLink=""
          infoLink=""
        />
        <ClassWithTeacher
          title="خلاقیت تصویری"
          desc={
            "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
          }
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic14.png"
          tName={"مدرس: آیلین شباهنگ"}
          tResumeLink={""}
          tImgSrc={"/pictures/teachers/ilin.png"}
          jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
          hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
          price={"۳/۵۰۰/۰۰۰"}
          sabtNameLink=""
          infoLink=""
        />
        <ClassWithTeacher
          title="خلاقیت نمایشی"
          desc={
            "به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری  را برای هنرجویانی که قصد دارند."
          }
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic15.png"
          tName={"مدرس: المیرا آزاد"}
          tResumeLink={""}
          tImgSrc={"/pictures/teachers/elmira.png"}
          jalasat={"تعداد جلسات : ۱۰۰ جلسه"}
          hours={"۳۰۰ ساعت آموزش مفید و کاربردی"}
          price={"۳/۵۰۰/۰۰۰"}
          sabtNameLink=""
          infoLink=""
        />
      </div>
      {/* <div className="bg-[#FAF3FF] w-dvw flex justify-center"> */}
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
    // </div>
  );
}
