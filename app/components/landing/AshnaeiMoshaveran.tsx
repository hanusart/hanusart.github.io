import Moshaver from "./Moshaver";
import { getAdvisors } from "@/services/getAdvisors";
import { AdvisorType } from "@/Types/AdvisorType";

export default async function AshnaeiMoshaverin() {
  const data = await getAdvisors();
  return (
    <div className="w-full mt-20 max-w-screen-xl flex flex-col items-center max-md:w-screen max-md:mt-10 max-md:px-10">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">
        آشنایی با گروه مشاورین هانوس
      </div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex justify-between w-full h-[500px] mt-12 flex-wrap max-md:mt-0 max-md:h-fit max-md:mb-28">
        {data.data.map((advisor: AdvisorType) => (
          <Moshaver
            key={advisor.id}
            name={advisor.attributes.name}
            field={advisor.attributes.major}
            imgsrc={advisor.attributes.avatar.data.attributes.url}
            university={advisor.attributes.university}
            resumeLink=""
            colorCode={advisor.attributes.colorCode}
          />
        ))}
      </div>
    </div>
  );
}
