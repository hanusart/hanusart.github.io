import { getPExamIntro } from "@/services/getPExamIntro";
import { MajorType } from "@/Types/MajorType";
import InfoBox from "@/app/components/InfoBox";
import LoremDesc from "@/app/components/LoremDesc";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import MarkdownRenderer from "@/app/components/MarkdownRenderer";
import { getMenuPExams } from "@/services/getMenuPExams";
import { MenuItemsType } from "@/Types/MenuItemsType";
import BeforeAfter from "@/app/components/BeforeAfter";
export default async function page({ params }: { params: { id: string } }) {
  const data: { data: MajorType } = await getPExamIntro(params.id);
  const majorsdata: { data: MenuItemsType[] } = await getMenuPExams();
  const numberOfMajors = majorsdata.data.length;
  const thisMajor = Number(params.id);
  const beforeMajor = thisMajor - 1;
  const afterMajor = thisMajor + 1;
  return (
    <div className="w-full">
      {data?.data != null ? (
        <>
          <InfoBox
            title={
              "معرفی ویژگی و شرایط آزمون عملی " + data?.data?.attributes?.title
            }
            desc={<LoremDesc />}
            imgsrc={
              process.env.NEXT_PUBLIC_API_URL +
              data?.data?.attributes?.icon.data.attributes.url
            }
            bgColor="bg-[#FFE7EF80]"
            PictureLeft={false}
            hasButtons={true}
            primaryButton={null}
            secondaryButton={MoshaverRaigan}
          />
          <div className="text-[25px] mt-10 text-justify max-md:px-10">
            <MarkdownRenderer content={data.data.attributes?.description} />
          </div>
          <BeforeAfter
            category="رشته "
            after={{
              name: majorsdata.data[afterMajor - 1]?.attributes.title,
              link: `/test/majors/${afterMajor}`,
            }}
            before={{
              name: majorsdata.data[beforeMajor - 1]?.attributes.title,
              link: `/test/majors/${beforeMajor}`,
            }}
          />
        </>
      ) : (
        <div className="w-full text-center text-[30px] font-[600]">
          Not Found!
        </div>
      )}
    </div>
  );
}
