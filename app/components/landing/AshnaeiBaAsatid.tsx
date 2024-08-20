import Link from "next/link";
import Image from "next/image";
import { getTeachers } from "@/services/getTeachers";
import { TeachersType } from "@/Types/TeachersType";
export default async function AshnaeiBaAsatid() {
  const teachers = await getTeachers();
  return (
    <div className="bg-thislightgreen py-20 text-thisdarkgreen mt-20 w-full px-5 min-h-[800px] flex flex-col items-center text-center max-md:py-10">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">
        آشنایی با اساتید هانوس
      </div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. 
      </div>
      <div className="flex flex-wrap justify-around w-full mt-12 max-w-screen-xl px-10 max-md:px-0 gap-y-5">
        {Array.isArray(teachers.data) &&
          teachers.data?.map(
            (teacher: TeachersType) =>
              [
                "فاطمه اکبری",
                "روژینا آزادی",
                "المیرا آزاد",
                "دانیال قزوینیان",
              ].includes(teacher.attributes.name) && (
                <Teachers
                  key={teacher.id}
                  name={teacher.attributes.name}
                  field={teacher.attributes.course}
                  job={teacher.attributes.major}
                  resumeLink={""}
                  imgsrc={teacher.attributes.avatar.data.attributes.url}
                />
              )
          )}
        {/* <Teachers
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
        /> */}
      </div>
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
    <div className="flex flex-col items-center text-thisdarkgreen bg-thislightgreen hover:bg-thisgreen rounded-full overflow-clip group w-[260px] h-[360px] hover:h-fit justify-between max-md:w-[45%] max-md:px-4 max-md:h-fit max-md:bg-thisgreen">
      <div className="text-[27px] font-[600] mt-10 max-md:text-[17px] ">
        {name}
      </div>
      <div className="text-[20px] font-[500] group-hover:mb-3 opacity-50 max-md:hidden">
        {field}
      </div>
      <div className="text-[15px] font-[400] h-0 overflow-hidden opacity-50 group-hover:h-fit group-hover:mb-5  max-md:h-fit  max-md:mb-5 max-md:text-[12px] max-md:mt-2">
        {job}
      </div>
      <Link
        className="text-[16px] py-1 font-[500] h-0 mb-3 overflow-hidden group-hover:inline group-hover:h-fit group-hover:border border-thisdarkgreen px-5 rounded-full max-md:text-[12px] max-md:inline max-md:h-fit max-md:border"
        href={resumeLink}
      >
        رزومه استاد
      </Link>
      <div>
        <Image priority={true} src={imgsrc} height={230} width={230} alt="" />
      </div>
    </div>
  );
}
