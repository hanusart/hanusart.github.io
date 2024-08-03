import InfoBox from "../components/InfoBox";
import AshnaeiMoshaveran from "../components/landing/AshnaeiMoshaveran";
import Image from "next/image";
export default function page() {
  const MoshaverRaigan = {
    link: "",
    name: "مشاوره رایگان",
  };
  const SabtNameClass = {
    link: "",
    name: "ثبت‌نام کلاس",
  };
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
      <AshnaeiMoshaveran />
      <InfoBox
        title={<span>مشاوره هانوس</span>}
        desc={
          <div className="text-[#47195980]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطر آن چنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
            و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic18.png"
        bgColor="bg-[#7DBEFF1A]"
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
        PictureLeft={true}
      />
      <div className="flex justify-between">
        <AdviseType
          text="مشاوره و برنامه ریزی ماهیانه"
          imgsrc="/pictures/InfoBoxPic/BoxPic1.png"
        />
        <AdviseType
          text="مشاوره تلفنی رایگان هانوس"
          imgsrc="/pictures/InfoBoxPic/BoxPic2.png"
        />
      </div>
    </div>
  );
}
function AdviseType({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="w-fit p-16 flex items-center bg-[#D9FF8E33] hover:bg-[#D9FF8E80] rounded-3xl hover:rounded-full gap-10">
      <Image src={imgsrc} height={220} width={220} alt="" />
      <div className="text-[35px] font-[600] w-[180px]">{text}</div>
    </div>
  );
}
