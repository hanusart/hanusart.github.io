import InfoBox from "@/app/components/InfoBox";
import PeopleIntroduction from "@/app/components/PeopleIntroduction";
import { SabtNameClass, MoshaverRaigan } from "@/Data/buttonLinks";
import { getAdvisors } from "@/services/getAdvisors";
import { AdvisorType } from "@/Types/AdvisorType";
export default async function page() {
  const data = await getAdvisors();
  return (
    <div className="max-w-screen-xl px-10">
      <InfoBox
        title={<span>گروه مشاوره و برنامه ریزی تیم هانوس</span>}
        desc={
          <div className="text-[#47195980] w-[506px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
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
              <div>
                <div className="text-[27px] font-[600] mb-2">
                  {advisor.attributes.name}
                </div>
                <div className="text-[20px] font-[400] opacity-60">
                  {advisor.attributes.major} / {advisor.attributes.university}
                </div>
              </div>
            }
            desc={advisor.attributes.description}
            borderColor={`border-[${advisor.attributes.colorCode}]`}
            imgBgColor={`bg-[${advisor.attributes.colorCode}]/30`}
            imgsrc={""}
          />
        ))}
    </div>
  );
}
