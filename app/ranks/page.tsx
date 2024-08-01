import InfoBox from "../components/InfoBox";
import Image from "next/image";
export default function Page() {
  const ErtebatBaMoshaver = {
    link: "",
    name: "ارتباط با مشاور ",
  };
  const SabteNam = {
    link: "",
    name: "ثبت‌نام",
  };
  const componentsArray = [];

  for (let i = 0; i < 20; i++) {
    componentsArray.push(
      <Ranks
        key={i}
        imgsrc="/stockperson.png"
        name="فاطمه زهرا کریمی"
        rank="۱۰"
        field="نقاشی"
        university="دانشگاه هنر"
      />
    );
  }

  return (
    <div className="max-w-screen-xl px-10 flex flex-col items-center">
      <InfoBox
        title=<div>
          رتبه های برتر <br></br>خانواده هانوس
        </div>
        desc={
          <span className="opacity-50">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic09.png"
        bgColor="bg-[#D18BFF1A]"
        PictureLeft={false}
        hasButtons
        primaryButton={SabteNam}
        secondaryButton={ErtebatBaMoshaver}
      />
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 mb-20 text-center">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex flex-wrap w-full justify-around gap-y-10 gap-x-3">
        {componentsArray}
      </div>
    </div>
  );
}

function Ranks({
  name,
  imgsrc,
  rank,
  field,
  university,
}: {
  name: string;
  imgsrc: string;
  rank: string;
  field: string;
  university: string;
}) {
  return (
    <div className="flex flex-col items-center bg-[#D18BFF33] hover:bg-[#D18BFF66] p-4 rounded-3xl text-[23px] font-[500]">
      <Image
        className="rounded-2xl"
        src={imgsrc}
        width={200}
        height={10}
        alt=""
      />
      <div className="text-thislightpurple my-5">{name}</div>
      <div className="font-[700] text-[25px]">رتبه {rank}</div>
      <div className="text-thislightpurple mt-3 mb-1">{field}</div>
      <div className="text-thislightpurple mt-1 mb-2">{university}</div>
    </div>
  );
}
