import Moshaver from "./Moshaver";
import { getAdvisors } from "@/services/getAdvisors";
import { AdvisorType } from "@/Types/AdvisorType";

export default async function AshnaeiMoshaverin() {
  const data = await getAdvisors();
  const colors = ["#7DBEFF", "#D18BFF", "#FFAFC8", "#ACC866"];
  return (
    <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center max-md:w-screen max-md:mt-10 max-md:px-5 max-xl:pb-20">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">
        آشنایی با گروه مشاورین هانوس
      </div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px] px-5">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex w-full justify-around mt-12 flex-wrap md:gap-y-10 overflow-hidden gap-x-2">
        {data?.data?.map((advisor: AdvisorType, index: number) => (
          <Moshaver
            key={advisor.id}
            name={advisor.attributes.name}
            field={advisor.attributes.major}
            imgsrc={advisor.attributes.avatar.data.attributes.url}
            university={advisor.attributes.university}
            resumeLink=""
            colorCode={colors[index]}
          />
        ))}
      </div>
    </div>
  );
}
