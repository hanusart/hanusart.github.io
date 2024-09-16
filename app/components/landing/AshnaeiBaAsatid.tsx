import Link from "next/link";
import Image from "next/image";
import { getTeachers } from "@/services/getTeachers";
import { TeachersType } from "@/Types/TeachersType";
export default async function AshnaeiBaAsatid() {
  const teachers = await getTeachers();
  if (!teachers) return <div></div>;
  return (
    <div className="w-screen bg-thislightgreen mt-20 md:h-[800px]">
      <div className="bg-thislightgreen py-20 text-thisdarkgreen  w-full px-5  flex flex-col items-center text-center max-md:py-10">
        <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">
          آشنایی با اساتید هانوس
        </div>
        <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است.
        </div>
        <div className="flex max-md:flex-wrap justify-around w-full mt-12 max-w-screen-xl px-10 max-md:px-0 gap-y-5">
          {Array.isArray(teachers?.data) &&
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
                    course={teacher.attributes.course}
                    major={teacher.attributes.major}
                    resumeLink={""}
                    imgsrc={teacher.attributes.avatar.data.attributes.url}
                  />
                )
            )}
        </div>
      </div>
    </div>
  );
}

function Teachers({
  name,
  course,
  major,
  resumeLink,
  imgsrc,
}: {
  name: string;
  course: string;
  major: string;
  resumeLink: string;
  imgsrc: string;
}) {
  return (
    <div className="flex flex-col items-center text-thisdarkgreen bg-thislightgreen hover:bg-thisgreen rounded-full overflow-clip group w-[260px] h-[360px] hover:h-fit justify-between max-md:w-[45%] max-md:px-4 max-md:h-fit max-md:bg-thisgreen">
      <div>
        <div className="w-full text-nowrap text-[27px] font-[600] mt-10 max-md:text-[17px] ">
          {name}
        </div>
        <div className="text-[20px] font-[500] md:group-hover:mb-3 opacity-50 max-md:text-[14px] mt-2">
          {course}
        </div>
      </div>
      <div className="text-[15px] font-[400] h-0 duration-300 overflow-y-hidden opacity-50 md:group-hover:h-5 md:group-hover:mb-5  max-md:h-8 max-md:leading-4  max-md:mb-5 max-md:text-[12px] max-md:mt-2">
        {major}
      </div>
      {/* <Link
        className="text-[16px] py-1 font-[500] h-0 mb-3 overflow-hidden md:group-hover:inline md:group-hover:h-fit md:group-hover:border border-thisdarkgreen px-5 max-md:px-3 rounded-full max-md:text-[12px] max-md:inline max-md:h-fit max-md:border"
        href={resumeLink}
      >
        رزومه استاد
      </Link> */}
      <div>
        <Image
          priority={true}
          src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
          height={230}
          width={230}
          alt=""
        />
      </div>
    </div>
  );
}
