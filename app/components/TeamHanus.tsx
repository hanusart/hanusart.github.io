import PersonLineIntroduction from "./PersonLineIntroduction";
import { HanusTeamType } from "@/Types/HanusTeamType";
import { getTeamHanus } from "@/services/getTeamHanus";
export default async function TeamHanus() {
  const teamMembers = await getTeamHanus();
  return (
    <div className="flex flex-col items-center mb-10">
      <div className="text-[48px] font-[600]">تیم هانوس</div>
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 ">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. 
      </div>
      <div className="gap-x-16 gap-y-10 mt-12 flex flex-wrap justify-center items-center max-w-screen-xl">
        {Array.isArray(teamMembers.data) &&
          teamMembers.data.map((member: HanusTeamType) => (
            <PersonLineIntroduction
              key={member.id}
              name={member.attributes.name}
              field={member.attributes.major}
              university={member.attributes.university}
              role={member.attributes.role}
              imgsrc={"/pictures/team/mahasti.png"}
              colorCode={member.attributes.colorCode}
            />
          ))}
      </div>
    </div>
  );
}
