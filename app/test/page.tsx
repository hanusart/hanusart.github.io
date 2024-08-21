import InfoBox from "../components/InfoBox";
import ClassWithPoints from "../components/classes/ClassWithPoints";
import { MoshaverRaigan, SabtName } from "@/Data/buttonLinks";
import { getClassWithPoints } from "@/services/getClassWithPoints";
import { ClassWithPointsType } from "@/Types/ClassWithPointsType";
import LoremDesc from "@/app/components/LoremDesc";
export default async function page() {
  const data = await getClassWithPoints();
  // console.log(data.data);
  return (
    <div className="w-full">
      <InfoBox
        title={
          <>
            <div>صفر تا صد آزمون عملی</div>
            <div>با تیم هانوس</div>
          </>
        }
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic22.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        primaryButton={SabtName}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      <InfoBox
        title={<span className="text-thisdarkgreen">کنکور هنر</span>}
        desc={
          <span className="text-[#355C4680]">
            به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم
            که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع،
            مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد دارند در
            مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد. داوطلبان کنکور
            هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری را
            برای هنرجویانی که قصد دارند در مسیر کنکور هنر به اهداف رنگی خود
            برسند، ارائه می‌دهد.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic11.png"
        bgColor="bg-[#FAFFF0]"
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
        PictureLeft
      />
      <InfoBox
        title={<div className="text-nowrap">لورم ایپسوم متن ساختگی</div>}
        desc={
          <div className="opacity-50">
            <div>
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد
              نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.
            </div>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic12.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
        PictureLeft={false}
      />
      <InfoBox
        title={<span className="text-nowrap">لورم ایپسوم متن ساختگی</span>}
        desc={
          <span className="opacity-50">
            به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم
            که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع،
            مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد دارند در
            مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد. داوطلبان کنکور
            هنر تشکیل شده‌ایم. سایت ما منابع، مشاوره‌ها و نیاز های یک کنکوری را
            برای هنرجویانی که قصد دارند در مسیر کنکور هنر به اهداف رنگی خود
            برسند، ارائه می‌دهد.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic23.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
        PictureLeft
      />
      {data.data &&
        data.data.map(
          (classs: ClassWithPointsType) =>
            classs.attributes.name == "کلاس طراحی هانوس / ویژه آزمون عملی" && (
              <ClassWithPoints
                key={classs.id}
                title={classs.attributes.name}
                desc={classs.attributes.description}
                imgsrc="/pictures/InfoBoxPic/InfoBoxPic20.png"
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
                colorCode={"bg-[#FAF3FF]"}
              />
            )
        )}
    </div>
  );
}
function Point({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-x-2">
      <div className="h-3 w-3 rounded-full bg-thispurple"></div>
      <div className="w-fit">{text}</div>
    </div>
  );
}
