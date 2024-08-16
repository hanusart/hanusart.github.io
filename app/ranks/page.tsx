import InfoBox from "../components/InfoBox";
import Image from "next/image";
import { SabtName, ErtebatBaMoshaver } from "@/Data/buttonLinks";
import { getTopStudents } from "@/services/getTopStudents";
import { TopStudentType } from "@/Types/TopStudentType";
export default async function Page() {
  const data = await getTopStudents();
  return (
    <div className="max-w-screen-xl px-10 flex flex-col items-center">
      <InfoBox
        title=<div>
          رتبه های برتر <br></br>خانواده هانوس
        </div>
        desc={
          <div className="opacity-50 w-[506px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic09.png"
        bgColor="bg-[#D18BFF1A]"
        PictureLeft={false}
        hasButtons
        primaryButton={SabtName}
        secondaryButton={ErtebatBaMoshaver}
      />
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 mb-20 text-center">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex flex-wrap w-full justify-around gap-y-10 gap-x-3">
        {Array.isArray(data.data) &&
          data.data.map((student: TopStudentType) => (
            <Ranks
              key={student.id}
              name={student.attributes.name}
              rank={student.attributes.rank}
              major={student.attributes.major}
              university={student.attributes.university}
              imgsrc=""
            />
          ))}
      </div>
    </div>
  );
}
function Ranks({
  name,
  imgsrc,
  rank,
  major,
  university,
}: {
  name: string;
  imgsrc: string;
  rank: string;
  major: string;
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
      <div className="font-[700] text-[25px] mt-2">رتبه {rank}</div>
      <div className="text-thislightpurple mt-2">{major}</div>
      <div className="text-thislightpurple mt-2 mb-2">{university}</div>
    </div>
  );
}
