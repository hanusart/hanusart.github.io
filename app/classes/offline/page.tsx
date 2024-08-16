import ClassWithTeacher from "@/app/components/classes/ClassWithTeacher";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import InfoBox from "@/app/components/InfoBox";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import { getClasses } from "@/services/getClasses";
import { ClassesType } from "@/Types/ClassesType";
import { getClassWithPoints } from "@/services/getClassWithPoints";
export default async function page() {
  const data = await getClasses();
  const data2 = await getClassWithPoints();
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
        {data2.data[1] && (
          <ClassWithPoints
            title={data2.data[1].attributes.name}
            desc={data2.data[1].attributes.description}
            imgsrc="/pictures/InfoBoxPic/InfoBoxPic21.png"
            tName={
              "مدرس: " + data2.data[1].attributes.teacher.data.attributes.name
            }
            jalasat={
              "تعداد جلسات: " +
              data2.data[1].attributes.number_of_sessions +
              " جلسه"
            }
            hours={
              data2.data[1].attributes.number_of_hours +
              " ساعت آموزش مفید و کاربردی"
            }
            support={data2.data[1].attributes.support}
            price={data2.data[1].attributes.price}
            sabtNameLink=""
            infoLink=""
            colorCode={data2.data[1].attributes.colorCode}
          />
        )}
        {/* <ClassWithPoints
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
        /> */}
      </div>
      <div className="w-full flex flex-wrap justify-between pt-20 gap-y-10">
        {Array.isArray(data.data) &&
          data.data.map((classs: ClassesType) => (
            <ClassWithTeacher
              key={classs.id}
              title={classs.attributes.name}
              imgsrc="/pictures/InfoBoxPic/InfoBoxPic16.png"
              tName={"مدرس: دانیال قزوینیان"}
              tResumeLink={""}
              tImgSrc={"/pictures/teachers/danial.png"}
              hours={
                classs.attributes.number_of_hours + " ساعت آموزش مفید و کاربردی"
              }
              price={classs.attributes.price}
              sabtNameLink=""
              infoLink=""
            />
          ))}
      </div>
      {data2.data[0] && (
        <ClassWithPoints
          title={data2.data[0].attributes.name}
          desc={data2.data[0].attributes.description}
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic20.png"
          tName={
            "مدرس: " + data2.data[0].attributes.teacher.data.attributes.name
          }
          jalasat={
            "تعداد جلسات: " +
            data2.data[0].attributes.number_of_sessions +
            " جلسه"
          }
          hours={
            data2.data[0].attributes.number_of_hours +
            " ساعت آموزش مفید و کاربردی"
          }
          support={data2.data[0].attributes.support}
          price={data2.data[0].attributes.price}
          sabtNameLink=""
          infoLink=""
          colorCode={"bg-[#FAF3FF]"}
        />
      )}
    </div>
  );
}
