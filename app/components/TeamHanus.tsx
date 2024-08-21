import PersonLineIntroduction from "./PersonLineIntroduction";
import { HanusTeamType } from "@/Types/HanusTeamType";
import { getTeamHanus } from "@/services/getTeamHanus";
export default async function TeamHanus() {
  const data = await getTeamHanus();
  // console.log(data.data);
  return (
    <div className="flex flex-col items-center mb-10 max-md:mb-20 max-md:w-full px-5">
      <div className="text-[48px] font-[600] max-md:text-[32px] ">تیم هانوس</div>
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 max-md:w-full max-md:text-[20px] text-center">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. 
      </div>
      <div className="gap-x-10 gap-y-10 mt-12 flex flex-wrap justify-center items-center max-w-screen-xl max-md:gap-x-3">
        {Array.isArray(data.data) &&
          data.data.map((member: HanusTeamType) => (
            <PersonLineIntroduction
              key={member.id}
              name={member.attributes.name}
              field={member.attributes.major}
              university={member.attributes.university}
              role={member.attributes.role}
              imgsrc={member.attributes.avatar.data.attributes.url}
              colorCode={member.attributes.colorCode}
            />
          ))}
      </div>
    </div>
  );
}
