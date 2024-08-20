import InfoBox from "@/app/components/InfoBox";
import PeopleIntroduction from "@/app/components/PeopleIntroduction";
import { SabtName, MoshaverRaigan } from "@/Data/buttonLinks";
import { getTeachers } from "@/services/getTeachers";
import { TeachersType } from "@/Types/TeachersType";
import LoremDesc from "@/app/components/LoremDesc";
export default async function page() {
  const teachers = await getTeachers();
  return (
    <div className="w-full">
      <InfoBox
        title={
          <>
            <div>معرفی گروه مدرسین</div>
            <div>تیم هانوس</div>
          </>
        }
        desc={<LoremDesc />}
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic24.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons={true}
        primaryButton={SabtName}
        secondaryButton={MoshaverRaigan}
        PictureLeft={false}
      />
      {Array.isArray(teachers.data) &&
        teachers.data?.map(
          (teacher: TeachersType) =>
            [1, 2, 3, 4].includes(teacher.id) && (
              <PeopleIntroduction
                key={teacher.id}
                titlePart={
                  <div className="flex flex-col gap-2 max-md:gap-0 max-md:items-center">
                    <div className="text-[27px] max-md:text-[22px] font-[600]">
                      {teacher.attributes.name}
                    </div>
                    <div className="text-[20px] max-md:text-[18px] font-[400] opacity-60">
                      مدرس {teacher.attributes.course}
                    </div>
                    <div className="text-[20px] max-md:text-[18px] font-[400] opacity-60">
                      {teacher.attributes.major} {teacher.attributes.university}
                    </div>
                  </div>
                }
                desc={teacher.attributes.description}
                borderColor={"border-[#ACC866]"}
                imgBgColor={"#ACC8663F"}
                imgsrc={teacher.attributes.avatar.data.attributes.url}
              />
            )
        )}
    </div>
  );
}
