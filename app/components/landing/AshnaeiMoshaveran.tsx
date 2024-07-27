import Link from "next/link";
import Image from "next/image";
export default function AshnaeiMoshaverin() {
  return (
    <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center">
      <div className="text-[48px]">آشنایی با گروه مشاورین هانوس</div>
      <div className="text-[20px] w-[627px] mt-5">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex justify-between w-full h-[500px]">
        <Moshaver
          name="نادر امیرخانی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/nader.png"
          university="دانشگاه هنر اصفهان"
          resumeLink=""
          color="bg-[#BEE1FFCC]"
          borderColor="border-[#7DBEFF]"
        />
        <Moshaver
          name="کوثر کریمی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/kosar.png"
          university="دانشگاه الزهرا"
          resumeLink=""
          color="bg-[#E6C3FFCC]"
          borderColor="border-[#D18BFF]"
        />
        <Moshaver
          name="پرنیا محمد زاده"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/parnia.png"
          university="دانشگاه تهران"
          resumeLink=""
          color="bg-[#FFCADBCC]"
          borderColor="border-[#FFAFC8]"
        />
        <Moshaver
          name="زهرا بهاری"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/zahra.png"
          university="دانشگاه تهران"
          resumeLink=""
          color="bg-[#D3ECA3CC]"
          borderColor="border-[#ACC866]"
        />
      </div>
    </div>
  );
}

function Moshaver({
  name,
  imgsrc,
  university,
  field,
  resumeLink,
  color,
  borderColor,
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  resumeLink: string;
  color: string;
  borderColor: string;
}) {
  return (
    <div className="group">
      <Image
        className={`rounded-full ${color}`}
        src={imgsrc}
        height={225}
        width={225}
        alt=""
      />
      <div className={`flex flex-col mr-12 border-r-2 pr-5 m-[-60px] absolute z-10 ${borderColor}`}>
        <div className="h-[80px] w-1"></div>
        <div className="text-[20px] font-black">{name}</div>
        <div className="text-[16px] opacity-50 mt-2">{university}</div>
        <div className="text-[16px] opacity-50 h-0 overflow-hidden group-hover:h-7 group-hover:mt-4">{field}</div>
        <Link
          className={`mt-2 text-[14px] px-5 bg-[#D18BFF59] rounded-full w-fit h-0 overflow-hidden group-hover:py-2 group-hover:h-fit ${color}`}
          href={resumeLink}
        >
          مشاهده رزومه مشاور
        </Link>
      </div>
    </div>
  );
}
