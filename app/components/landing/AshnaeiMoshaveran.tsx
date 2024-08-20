import Link from "next/link";
import Image from "next/image";
export default function AshnaeiMoshaverin() {
  return (
    <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center max-md:w-screen max-md:mt-10 max-md:px-10">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">آشنایی با گروه مشاورین هانوس</div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex justify-between w-full h-[500px] mt-12 flex-wrap max-md:mt-0 max-md:h-fit max-md:mb-28">
        <Moshaver
          name="نادر امیرخانی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/nader.png"
          university="دانشگاه هنر اصفهان"
          resumeLink=""
          bgColor="bg-[#BEE1FFCC]"
          resumeHoverColor="hover:bg-[#BEE1FFCC] hover:border-[#BEE1FFCC]"
          borderColor="border-[#7DBEFF]"
        />
        <Moshaver
          name="کوثر کریمی"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/kosar.png"
          university="دانشگاه الزهرا"
          resumeLink=""
          bgColor="bg-[#E6C3FFCC]"
          resumeHoverColor="hover:bg-[#E6C3FFCC] hover:border-[#E6C3FFCC]"
          borderColor="border-[#D18BFF]"
        />
        <Moshaver
          name="پرنیا محمد زاده"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/parnia.png"
          university="دانشگاه تهران"
          resumeLink=""
          bgColor="bg-[#FFCADBCC]"
          resumeHoverColor="hover:bg-[#FFCADBCC] hover:border-[#FFCADBCC]"
          borderColor="border-[#FFAFC8]"
        />
        <Moshaver
          name="زهرا بهاری"
          field="کارشناس نقاشی"
          imgsrc="/pictures/moshavers/zahra.png"
          university="دانشگاه تهران"
          resumeLink=""
          bgColor="bg-[#D3ECA3CC]"
          resumeHoverColor="hover:bg-[#D3ECA3CC] hover:border-[#D3ECA3CC]"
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
  bgColor,
  resumeHoverColor,
  borderColor,
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  resumeLink: string;
  bgColor: string;
  resumeHoverColor: string;
  borderColor: string;
}) {
  return (
    <div className="group max-md:scale-[60%] max-md:-mx-[60px] max-md:mb-12">
      <div className={`h-[250px] w-[250px] absolute mix-blend-color -mb-[250px] ${bgColor} rounded-full`}></div>
      <Image
        className={`rounded-full ${bgColor} `}
        src={imgsrc}
        priority={true}
        height={250}
        width={250}
        alt=""
      />
      <div
        className={`flex flex-col mr-10 border-r-[3px] pr-5 m-[-60px] absolute z-10 ${borderColor}`}
      >
        <div className="h-[80px] w-1"></div>
        <div className="text-[27px] font-[600]">{name}</div>
        <div className="text-[20px] font-[400] opacity-50 mt-2">
          {university}
        </div>
        <div className="text-[20px] font-[400] opacity-50 h-0 overflow-hidden group-hover:h-7 group-hover:mt-4 max-md:h-7 max-md:mt-4">
          {field}
        </div>
        <Link
          className={`text-[14px] px-5 rounded-full w-fit h-0 overflow-hidden group-hover:mt-4 group-hover:py-2 group-hover:h-fit group-hover:border-[0.5px] max-md:mt-4 max-md:py-2 max-md:h-fit max-md:border-[0.5px] border-thispurple ${resumeHoverColor}`}
          href={resumeLink}
        >
          مشاهده رزومه مشاور
        </Link>
      </div>
    </div>
  );
}
