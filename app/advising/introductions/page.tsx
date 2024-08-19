import InfoBox from "@/app/components/InfoBox";
import PeopleIntroduction from "@/app/components/PeopleIntroduction";
import { SabtNameClass, MoshaverRaigan } from "@/Data/buttonLinks";
import { getAdvisors } from "@/services/getAdvisors";
import { AdvisorType } from "@/Types/AdvisorType";
import LoremDesc from "@/app/components/LoremDesc";
export default async function page() {
  const data = await getAdvisors();
  return (
    <div className="w-full">
      <InfoBox
        title={<span>گروه مشاوره و برنامه ریزی تیم هانوس</span>}
        desc={
          <LoremDesc/>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic17.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtNameClass}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      {Array.isArray(data.data) &&
        data.data.map((advisor: AdvisorType) => (
          <PeopleIntroduction
            key={advisor.id}
            titlePart={
              <div className="flex flex-col items-center">
                <div className="text-[27px] font-[600] mb-2 max-md:text-[22px]">
                  {advisor.attributes.name}
                </div>
                <div className="text-[20px] font-[400] opacity-60 text-center max-md:text-[18px]">
                  {advisor.attributes.major} از {advisor.attributes.university}
                </div>
              </div>
            }
            desc={advisor.attributes.description}
            borderColor={`border-[${advisor.attributes.colorCode}]`}
            imgBgColor={`bg-[${advisor.attributes.colorCode}]`}
            imgsrc={"/pictures/teachers/danial.png"}
          />
        ))}
    </div>
  );
}
