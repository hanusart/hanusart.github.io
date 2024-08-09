import InfoBox from "@/app/components/InfoBox";
import PeopleIntroduction from "@/app/components/PeopleIntroduction";
import { SabtName, MoshaverRaigan } from "@/Data/buttonLinks";
const desc =
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.";
export default function page() {
  return (
    <div className="max-w-screen-xl px-10">
      <InfoBox
        title={
          <>
            <div>معرفی گروه مدرسین</div>
            <div>تیم هانوس</div>
          </>
        }
        desc={
          <div className="text-[#47195980] w-[506px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic24.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtName}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">دانیال قزوینیان</div>
            <div className="text-[20px] font-[400] opacity-60 mb-2">
              مدرس درک عمومی ریاضی فیزیک
            </div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناسی ارشد اقتصاد دانشگاه تهران
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#ACC866]"}
        imgBgColor={"bg-[#ACC866]/30"}
        imgsrc={"/pictures/teachers/danial.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">روژینا آزادی</div>
            <div className="text-[20px] font-[400] opacity-60 mb-2">
              مدرس درک عمومی هنر
            </div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناسی ارتباط تصویری دانشگاه تهران
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#ACC866]"}
        imgBgColor={"bg-[#ACC866]/30"}
        imgsrc={"/pictures/teachers/rojina.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">آیلین شباهنگ</div>
            <div className="text-[20px] font-[400] opacity-60 mb-2">
              مدرس خلاقیت تصویری
            </div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناسی ادبیات نمایشی دانشگاه سوره
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#ACC866]"}
        imgBgColor={"bg-[#ACC866]/30"}
        imgsrc={"/pictures/teachers/ilin.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">المیرا آزاد</div>
            <div className="text-[20px] font-[400] opacity-60 mb-2">
              مدرس خلاقیت نمایشی
            </div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناس ارشد ادبیات نمایشی
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#ACC866]"}
        imgBgColor={"bg-[#ACC866]/30"}
        imgsrc={"/pictures/teachers/elmira.png"}
      />
    </div>
  );
}
