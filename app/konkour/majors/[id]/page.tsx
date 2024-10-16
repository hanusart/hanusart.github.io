import { getMajorIntro } from "@/services/getMajorIntro";
import { MajorType } from "@/Types/MajorType";
import InfoBox from "@/app/components/InfoBox";
import LoremDesc from "@/app/components/LoremDesc";
import { MoshaverRaigan } from "@/Data/buttonLinks";
import MarkdownRenderer from "@/app/components/MarkdownRenderer";
import { getMenuMajors } from "@/services/getMenuMajors";
import { MenuItemsType } from "@/Types/MenuItemsType";
import BeforeAfter from "@/app/components/BeforeAfter";
export default async function page({ params }: { params: { id: string } }) {
  const data: { data: MajorType } = await getMajorIntro(params.id);
  const majorsdata: { data: MenuItemsType[] } = await getMenuMajors();
  const thisMajor = Number(params.id);
  const beforeMajor = thisMajor - 1;
  const afterMajor = thisMajor + 1;

  return (
    <div className="w-full">
      {data?.data != null ? (
        <>
          <InfoBox
            title={
              <>
                <span>معرفی رشته </span>
                <div className="font-[700]">
                  {data?.data?.attributes?.title}
                </div>
              </>
            }
            desc={<LoremDesc />}
            imgsrc={
              data?.data?.attributes?.icon?.data?.attributes?.url
                ? process.env.NEXT_PUBLIC_API_URL +
                  data?.data?.attributes.icon.data.attributes.url
                : "/pictures/InfoBoxPic/InfoBoxPic10.png"
            }
            bgColor="bg-[#FFE7EF80]"
            PictureLeft={false}
            hasButtons={true}
            primaryButton={null}
            secondaryButton={MoshaverRaigan}
          />
          <div className="md:text-[22px] mt-10 max-md:px-10 max-sm:px-2">
            <MarkdownRenderer content={data?.data?.attributes?.description} />
          </div>
          <BeforeAfter
            category="رشته "
            after={{
              name: majorsdata?.data[afterMajor - 1]?.attributes.title,
              link: `/konkour/majors/${afterMajor}`,
            }}
            before={{
              name: majorsdata?.data[beforeMajor - 1]?.attributes.title,
              link: `/konkour/majors/${beforeMajor}`,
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
