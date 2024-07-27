import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col items-center w-full text-thispurple">
      <div className="bg-navbarpink w-full rounded-2xl flex px-10 py-20 max-w-screen-xl mt-10">
        <div className="flex flex-col text-right justify-between">
          <div>
            <div className="text-[60px]">هانوس در جست و جوی هنرمندان آینده</div>
            <div className="text-[30px] text-thislightpurple">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است.
            </div>
          </div>
          <div className="flex text-[30px] gap-5">
            <button className="bg-thispurple px-6 rounded-2xl w-[175px] text-thispink h-[80px]">
              ثبت‌نام
            </button>
            <button className="border px-6 border-thispurple rounded-2xl w-[175px] h-[80px]">
              درباره ما
            </button>
          </div>
        </div>
        <Image
          className="-ml-20"
          src={"/study.png"}
          height={460}
          width={612}
          alt=""
        />
      </div>
      <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center text-center">
        <div className="text-[48px]">معرفی کلاس های هانوس</div>
        <div className="text-[20px] w-[627px] mt-5 ">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. 
        </div>
        <div className="flex justify-between w-full mt-10">
          <Classes
            text={"درک عمومی هنر"}
            imgsrc="/pictures/classes/darkhonar.png"
          />
          <Classes
            text={"خلاقیت تصویری"}
            imgsrc="/pictures/classes/tasviri.png"
          />
          <Classes
            text={"خلاقیت نمایشی"}
            imgsrc="/pictures/classes/namayeshi.png"
          />
          <Classes
            text={"ریاضی و فیزیک"}
            imgsrc="/pictures/classes/riazi.png"
          />
        </div>
      </div>
      <div className="bg-thislightgreen text-thisdarkgreen mt-20 w-full h-[720px] flex flex-col items-center">
        <div className="text-[48px] mt-20">آشنایی با اساتید هانوس</div>
        <div className="text-[20px] w-[627px] mt-5 text-center">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. 
        </div>
        <div className="flex justify-between w-full mt-10 max-w-screen-xl">
          <Teachers
            name={"آیلین شباهنگ"}
            field={"خلاقیت تصویری"}
            job={"کارشناس ارتباط تصویری"}
            resumeLink={""}
            imgsrc={"/pictures/teachers/ilin.png"}
          />
          <Teachers
            name={"المیرا آزاد"}
            field={"خلاقیت نمایشی"}
            job={"کارشناس ارتباط تصویری"}
            resumeLink={""}
            imgsrc={"/pictures/teachers/elmira.png"}
          />
          <Teachers
            name={"روژینا آزادی"}
            field={"درک عمومی هنر"}
            job={"کارشناس ارتباط تصویری"}
            resumeLink={""}
            imgsrc={"/pictures/teachers/rojina.png"}
          />
          <Teachers
            name={"دانیال قزوینیان"}
            field={"درک عمومی ریاضی"}
            job={"کارشناس ارتباط تصویری"}
            resumeLink={""}
            imgsrc={"/pictures/teachers/danial.png"}
          />
        </div>
      </div>
      <div className="flex w-full mt-20 max-w-screen-xl bg-thislightblue px-10 py-20 rounded-2xl align-middle justify-around">
        <Image src={"/computerworker.png"} height={289} width={359} alt="" />
        <div className="flex flex-col w-[512px] justify-between">
          <div className="text-[30px] text-right">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
          <div className="flex text-[30px] gap-5">
            <button className="bg-thispurple px-6 rounded-2xl w-[175px] text-thispink h-[80px]">
              ثبت‌نام
            </button>
            <button className="border px-6 border-thispurple rounded-2xl w-[175px] h-[80px]">
              درباره ما
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#D18BFF59] flex w-full max-w-screen-xl justify-around mt-20 rounded-full py-10">
        <Property
          imgsrc="/pictures/property/check.svg"
          text="تایید شده توسط وزارت علوم"
        />
        <Property
          imgsrc="/pictures/property/graduate.svg"
          text="۵۰۰+ هنرجو موفق هانوسی"
        />
        <Property
          imgsrc="/pictures/property/laptop.svg"
          text="زیر نظر مشاورین و اساتید برتر"
        />
      </div>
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
            color='#BEE1FFCC'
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
    </div>
  );
}
function Classes({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="text-thislightpurple hover:text-thispurple">
      <div className="p-5 bg-thisextralightpurple rounded-2xl hover:bg-thispink hover:rounded-full transition-all duration-500">
        <Image src={imgsrc} height={225} width={225} alt="" />
      </div>
      <div className="text-[20px] mt-5 font-black">{text}</div>
    </div>
  );
}

function Teachers({
  name,
  field,
  job,
  resumeLink,
  imgsrc,
}: {
  name: string;
  field: string;
  job: string;
  resumeLink: string;
  imgsrc: string;
}) {
  return (
    <div className="flex flex-col items-center text-thisdarkgreen bg-thislightgreen hover:bg-thisgreen rounded-full overflow-clip group w-[260px] h-[340px] hover:h-fit">
      <div className="text-[30px] mt-10 font-black">{name}</div>
      <div className="text-[20px] group-hover:mb-3 font-semibold opacity-50">
        {field}
      </div>
      <div className="text-[16px] h-0 overflow-hidden opacity-50 group-hover:h-fit group-hover:mb-5">
        {job}
      </div>
      <Link
        className="hidden group-hover:inline border border-thisdarkgreen px-5 py-1 text-[16px] rounded-full font-bold"
        href={resumeLink}
      >
        رزومه استاد
      </Link>
      <div>
        <Image src={imgsrc} height={230} width={230} alt="" />
      </div>
    </div>
  );
}
function Property({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-6 items-center">
      <Image src={imgsrc} width={112} height={100} alt="" />
      <div className="text-right w-[160px] text-[25px]">{text}</div>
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
