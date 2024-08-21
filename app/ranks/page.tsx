import InfoBox from "../components/InfoBox";
import Image from "next/image";
import { SabtName, ErtebatBaMoshaver } from "@/Data/buttonLinks";
import { getTopStudents } from "@/services/getTopStudents";
import { TopStudentType } from "@/Types/TopStudentType";
import LoremDesc from "@/app/components/LoremDesc";
export default async function Page() {
  const data = await getTopStudents();
  return (
    <div className="w-full flex flex-col items-center">
      <InfoBox
        title=<div>
          رتبه های برتر <br></br>خانواده هانوس
        </div>
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic09.png"
        bgColor="bg-[#D18BFF1A]"
        PictureLeft={false}
        hasButtons
        primaryButton={SabtName}
        secondaryButton={ErtebatBaMoshaver}
      />
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 mb-20 text-center max-md:w-full max-md:text-[20px] max-md:mt-0">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex flex-wrap w-full justify-around gap-y-10 gap-x-3 max-md:gap-y-4">
        {Array.isArray(data.data) &&
          data.data.map((student: TopStudentType) => (
            <Ranks
              key={student.id}
              name={student.attributes.name}
              rank={student.attributes.rank}
              major={student.attributes.major}
              university={student.attributes.university}
              imgsrc={student.attributes.avatar.data.attributes.url}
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
    <div className="flex flex-col items-center bg-[#D18BFF33] hover:bg-[#D18BFF66] p-4 rounded-3xl text-[23px] font-[500] max-md:text-[18px]">
      <div className="w-[200px] relative aspect-[3/4] max-md:w-full rounded-2xl">
        <Image
          className="rounded-xl"
          src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
          priority={true}
          fill
          alt=""
          objectFit="cover"
        />
      </div>
      <div className="text-thislightpurple md:my-5 max-md:mt-5">{name}</div>
      <div className="font-[700] text-[25px] max-md:text-[20px] mt-2">
        رتبه {rank}
      </div>
      <div className="text-thislightpurple mt-2">{major}</div>
      <div className="text-thislightpurple mt-2 mb-2">{university}</div>
    </div>
  );
}
