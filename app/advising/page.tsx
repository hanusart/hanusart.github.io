import InfoBox from "../components/InfoBox";
import AshnaeiMoshaveran from "../components/landing/AshnaeiMoshaveran";
import PhoneField from "../components/advising/PhoneField";
import Image from "next/image";
import LoremDesc from "@/app/components/LoremDesc";
import Link from "next/link";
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
    <div className="w-full flex flex-col items-center">
      <InfoBox
        title={<span>گروه مشاوره و برنامه ریزی تیم هانوس</span>}
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic17.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      {/* <AshnaeiMoshaveran /> */}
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
      <PhoneField />
      <div className="flex justify-between gap-5 w-full">
        <AdviseType
          text="مشاوره و برنامه ریزی ماهیانه"
          imgsrc="/pictures/InfoBoxPic/BoxPic1.png"
          link="https://t.me/hanus_art"
        />
        <AdviseType
          text="مشاوره تلفنی رایگان هانوس"
          imgsrc="/pictures/InfoBoxPic/BoxPic2.png"
          link="/contact"
        />
      </div>
    </div>
  );
}
function AdviseType({
  text,
  imgsrc,
  link,
}: {
  text: string;
  imgsrc: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      className="w-fit p-16 flex items-center bg-[#D9FF8E33] hover:bg-[#D9FF8E80] rounded-3xl hover:rounded-full gap-x-10 max-md:flex-col max-md:p-7"
    >
      <div className="w-[220px] aspect-square relative max-md:w-full max-md:-mt-20 max-md:mb-2">
        <Image priority={true} src={imgsrc} fill alt="" className="object-contain" />
      </div>
      <div className="text-[35px] font-[600] w-[180px] max-md:text-center max-md:text-[20px] max-md:w-full">
        {text}
      </div>
    </Link>
  );
}
