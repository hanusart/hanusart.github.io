import { getMajorIntro } from "@/services/getMajorIntro";
export default async function page({ params }: { params: { id: string } }) {
  const data = await getMajorIntro(params.id);
  console.log(data);
  return (
    <div className="max-w-screen-xl w-full px-10">
      {data.data != null ? (
        <>
          <div className="w-full text-[30px] font-[600]">
            {data.data.attributes?.title}
          </div>
          <div className="text-[25px] mt-10">
            {data.data.attributes?.description}
          </div>
        </>
      ) : (
        <div className="w-full text-center text-[30px] font-[600]">
          پیدا نکردم!
        </div>
      )}
    </div>
  );
}
