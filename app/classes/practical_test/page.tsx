import InfoBox from "@/app/components/InfoBox";
import Image from "next/image";
import Link from "next/link";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import { getClassWithPoints } from "@/services/getClassWithPoints";
export default async function page() {
  const data = await getClassWithPoints();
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
      {data.data[0] && (
        <ClassWithPoints
          key={data.data[0].id}
          title={data.data[0].attributes.name}
          desc={data.data[0].attributes.description}
          imgsrc="/pictures/InfoBoxPic/InfoBoxPic20.png"
          tName={
            "مدرس: " + data.data[0].attributes.teacher.data.attributes.name
          }
          jalasat={
            "تعداد جلسات: " +
            data.data[0].attributes.number_of_sessions +
            " جلسه"
          }
          hours={
            data.data[0].attributes.number_of_hours +
            " ساعت آموزش مفید و کاربردی"
          }
          support={data.data[0].attributes.support}
          price={data.data[0].attributes.price}
          sabtNameLink=""
          infoLink=""
          colorCode={"bg-[#FAF3FF]"}
        />
      )}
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
