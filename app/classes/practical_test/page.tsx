import InfoBox from "@/app/components/InfoBox";
import Image from "next/image";
import Link from "next/link";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import { ClassWithPointsType } from "@/Types/ClassWithPointsType";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import { getClassWithPoints } from "@/services/getClassWithPoints";
import LoremDesc from "@/app/components/LoremDesc";
export default async function page() {
  const data = await getClassWithPoints();
  return (
    <div className="w-full flex flex-col items-center">
      <InfoBox
        title={
          <>
            <div className="text-nowrap">ثبت‌نام کلاس کنکور عملی</div>
            <div className="text-nowrap">طراحی با تیم هانوس</div>
          </>
        }
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic25.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={null}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      {data?.data &&
        data?.data?.map((classs: ClassWithPointsType) => (
          <>
            {classs.attributes.name == "کلاس طراحی هانوس / ویژه آزمون عملی" && (
              <ClassWithPoints
                key={classs.id}
                title={classs.attributes.name}
                desc={classs.attributes.description}
                imgsrc={classs.attributes.avatar.data.attributes.url}
                tName={
                  "مدرس: " + classs.attributes.teacher.data.attributes.name
                }
                jalasat={
                  "تعداد جلسات: " +
                  classs.attributes.number_of_sessions +
                  " جلسه"
                }
                hours={
                  classs.attributes.number_of_hours +
                  " ساعت آموزش مفید و کاربردی"
                }
                support={classs.attributes.support}
                price={classs.attributes.price}
                sabtNameLink=""
                infoLink=""
                colorCode={`bg-[${classs.attributes.colorCode}]`}
              />
            )}
          </>
        ))}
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
