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
      <div className="flex justify-between w-full">
        <Moshaver
          name="نادر امیرخانی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/nader.png"
          university="دانشگاه هنر اصفهان"
          resumeLink=""
          color="#BEE1FFCC"
        />
        <Moshaver
          name="کوثر کریمی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/kosar.png"
          university="دانشگاه الزهرا"
          resumeLink=""
          color="#E6C3FFCC"
        />
        <Moshaver
          name="پرنیا محمد زاده"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/parnia.png"
          university="دانشگاه تهران"
          resumeLink=""
          color="#FFCADBCC"
        />
        <Moshaver
          name="زهرا بهاری"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/zahra.png"
          university="دانشگاه تهران"
          resumeLink=""
          color="#D3ECA3CC"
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
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  resumeLink: string;
  color: string;
}) {
  return (
    <div>
      <Image
        className={`rounded-full bg-[${color}]`}
        src={imgsrc}
        height={225}
        width={225}
        alt=""
      />
      <div className="flex flex-col justify-end">
        <div className="text-[20px] font-black">{name}</div>
        <div className="text-[16px] opacity-50">{university}</div>
        <div className="text-[16px] opacity-50">{field}</div>
        <Link
          className="text-[14px] px-5 py-2 bg-[#D18BFF59] rounded-full w-fit"
          href={resumeLink}
        >
          مشاهده رزومه مشاور
        </Link>
      </div>
    </div>
  );
}
