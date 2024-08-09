import InfoBox from "@/app/components/InfoBox";
import PeopleIntroduction from "@/app/components/PeopleIntroduction";
import { SabtNameClass, MoshaverRaigan } from "@/Data/buttonLinks";
const desc =
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.";
export default function page() {
  return (
    <div className="max-w-screen-xl px-10">
      <InfoBox
        title={<span>گروه مشاوره و برنامه ریزی تیم هانوس</span>}
        desc={
          <div className="text-[#47195980] w-[506px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic17.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">کوثر کریمی</div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناس نقاشی / دانشگاه الزهرا
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#D18BFF]"}
        imgBgColor={"bg-[#D18BFF]/30"}
        imgsrc={"/pictures/moshavers/kosar.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">نادر امیرخانی</div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناس نقاشی / دانشگاه هنر اصفهان
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#7DBEFF]"}
        imgBgColor={"bg-[#7DBEFF]/30"}
        imgsrc={"/pictures/moshavers/nader.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">زهرا بهاری </div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناس ادبیات نمایشی / دانشگاه تهران
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#ACC866]"}
        imgBgColor={"bg-[#ACC866]/30"}
        imgsrc={"/pictures/moshavers/zahra.png"}
      />
      <PeopleIntroduction
        titlePart={
          <div>
            <div className="text-[27px] font-[600] mb-2">پرنیا محمد زاده</div>
            <div className="text-[20px] font-[400] opacity-60">
              کارشناس نقاشی / دانشگاه تهران
            </div>
          </div>
        }
        desc={desc}
        borderColor={"border-[#FFAFC8]"}
        imgBgColor={"bg-[#FFAFC8]/30"}
        imgsrc={"/pictures/moshavers/parnia.png"}
      />
    </div>
  );
}
