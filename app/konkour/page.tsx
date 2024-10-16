import InfoBox from "../components/InfoBox";
import LoremDesc from "@/app/components/LoremDesc";
import {
  MoshaverRaigan,
  ErtebatBaMoshaver,
  SabtName,
  SabtNameClass,
} from "@/Data/buttonLinks";
export default function page() {
  return (
    <div className="w-full">
      <InfoBox
        title={
          <>
            <div>کنکور هنر ۱۴۰۴</div>
            <div>با تیم هانوس</div>
          </>
        }
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic10.png"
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
        title={<div className="md:text-nowrap">لورم ایپسوم متن ساختگی</div>}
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
        title={<span>درک عمومی هنر</span>}
        desc={
          <div className="text-[#47195980] w-[650px] max-md:w-full">
            <span>
              به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر
              هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما
              منابع، مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد
              دارند در مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد.
            </span>
            <ListPoints />
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic13.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={ErtebatBaMoshaver}
        PictureLeft={false}
      />
      <InfoBox
        title={<span>خلاقیت تصویری</span>}
        desc={
          <div className="text-[#47195980]">
            <span>
              به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر
              هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما
              منابع، مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد
              دارند در مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد.
            </span>
            <ListPoints />
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic14.png"
        bgColor="bg-[#D18BFF1A]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={null}
        PictureLeft={true}
      />
      <InfoBox
        title={<span>خلاقیت نمایشی</span>}
        desc={
          <div className="text-[#47195980]">
            <span>
              به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر
              هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما
              منابع، مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد
              دارند در مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد.
            </span>
            <ListPoints />
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic15.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={null}
        PictureLeft={false}
      />
      <InfoBox
        title={<span className="md:text-nowrap">درک عمومی ریاضی فیزیک</span>}
        desc={
          <div className="text-[#47195980]">
            <span>
              به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر
              هستیم که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما
              منابع، مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد
              دارند در مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد.
            </span>
            <ListPoints />
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic16.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={ErtebatBaMoshaver}
        PictureLeft={true}
      />
    </div>
  );
}
function Point({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-x-2">
      <div className="w-3 max-md:w-2 aspect-square mt-3.5 rounded-full bg-thispurple"></div>
      <div className="w-fit text-right">{text}</div>
    </div>
  );
}
function ListPoints() {
  return (
    <div className="text-[25px] max-md:text-[18px] w-[700px] max-md:w-full mt-10 flex flex-col gap-y-2">
      <Point text={"لورم ایپسوم متن ساختگی با تولید سادگی"} />
      <Point text={"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم"} />
      <Point text={"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم"} />
    </div>
  );
}
