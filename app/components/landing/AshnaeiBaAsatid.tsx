import Link from "next/link";
import Image from "next/image";
export default function AshnaeiBaAsatid(){
    return(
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
        </div>)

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
      <div className="flex flex-col items-center text-thisdarkgreen bg-thislightgreen hover:bg-thisgreen rounded-full overflow-clip group w-[260px] h-[352px] hover:h-fit justify-between">
        <div className="text-[30px] mt-10 font-black">{name}</div>
        <div className="text-[20px] group-hover:mb-3 font-semibold opacity-50">
          {field}
        </div>
        <div className="text-[16px] h-0 overflow-hidden opacity-50 group-hover:h-fit group-hover:mb-5">
          {job}
        </div>
        <Link
          className="h-0 overflow-hidden group-hover:inline group-hover:h-fit group-hover:border border-thisdarkgreen px-5 group-hover:py-1 text-[16px] rounded-full font-bold"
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