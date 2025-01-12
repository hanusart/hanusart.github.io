import ClassWithTeacher from "@/app/components/classes/ClassWithTeacher";
import ClassWithPoints from "@/app/components/classes/ClassWithPoints";
import InfoBox from "@/app/components/InfoBox";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import { getClassWithPoints } from "@/services/getClassWithPoints";
import LoremDesc from "@/app/components/LoremDesc";
import { ClassWithPointsType } from "@/Types/ClassWithPointsType";
import { cookies } from "next/headers";
import { getMe } from "@/services/getMe";
export default async function page() {
  const data = await getClassWithPoints();
  const token = cookies().get("token");
  let username = "";
  let id = null;
  if (token) {
    const me = await getMe(token.value);
    username = me?.username;
    id = me?.id;
  }
  console.log("inside class with point", data);
  return (
    <div className="w-full flex flex-col items-center">
      <InfoBox
        title={"ثبت‌نام کلاس‌های آفلاین کنکور هنر با تیم هانوس"}
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic10.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={null}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      {data?.data &&
        data?.data?.map((classs: ClassWithPointsType) => (
          <>
            {classs.attributes.name == "پکیج صفر تا صد کنکور هنر" && (
              <ClassWithPoints
                key={classs.id}
                title={classs.attributes.name}
                desc={classs.attributes.description}
                imgsrc={classs.attributes.avatar.data.attributes.url}
                tName={
                  "مدرس: " + classs?.attributes?.teacher?.data?.attributes?.name
                }
                jalasat={
                  "تعداد جلسات: " +
                  classs?.attributes.number_of_sessions +
                  " جلسه"
                }
                hours={
                  classs?.attributes.number_of_hours +
                  " ساعت آموزش مفید و کاربردی"
                }
                support={classs?.attributes.support}
                price={classs?.attributes.price}
                sabtNameLink=""
                infoLink=""
                colorCode={`bg-[${classs?.attributes.colorCode}]`}
              />
            )}
          </>
        ))}
      <div className="w-full flex flex-wrap justify-between pt-20 gap-y-10">
        {Array.isArray(data?.data) &&
          data?.data?.map(
            (classs: ClassWithPointsType) =>
              classs.attributes.name != "کلاس طراحی هانوس / ویژه آزمون عملی" &&
              classs.attributes.name != "پکیج صفر تا صد کنکور هنر" && (
                <ClassWithTeacher
                  key={classs.id}
                  username={username}
                  token={token?.value}
                  id={classs.id}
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
                  tResumeLink={""}
                  tImgSrc={
                    classs.attributes.teacher.data.attributes.avatar.data
                      .attributes.formats.small.url
                  }
                  price={classs.attributes.price}
                  sabtNameLink=""
                  infoLink=""
                  colorCode={`bg-[${classs.attributes.colorCode}]`}
                />
              )
          )}
      </div>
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
