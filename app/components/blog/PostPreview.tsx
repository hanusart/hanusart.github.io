import Link from "next/link";
import Image from "next/image";
export default function PostPreview({
  link,
  title,
  tags,
  imgsrc,
}: {
  link: string;
  title: string;
  tags: any;
  imgsrc: string;
}) {
  const tagSet = tags.map((tagItem: string) => {
    return (
      <div
        className="px-5 py-1 bg-[#355C4680] text-white text-[16px] text-[500] rounded-full text-nowrap max-md:text-[13px]"
        key={tagItem}
      >
        {tagItem}
      </div>
    );
  });
  return (
    <Link href={link} className="max-md:w-screen px-5">
      <div className="group flex flex-col gap-y-2 md:items-start max-md:items-center md:max-w-[340px] h-fit rounded-2xl hover:bg-[#EDF9E8] md:p-3 max-md:flex-row-reverse w-full  max-md:border z-10">
        <div className="h-[230px] py-2 flex flex-col justify-between max-md:w-full max-md:max-w-[48%]  max-md:h-[40vw]">
          <div className="text-[27px] text-thisdarkgreen font-[600] max-md:text-[15px] pl-4 max-md:pr-3">
            {title}
          </div>
          <div className="relative overflow-hidden">
            <div className="max-md:h-14 aspect-square bg-white group-hover:bg-[#EDF9E8] absolute -left-12 -top-5 blur-sm"></div>
            <div className="max-md:h-14 aspect-square bg-white group-hover:bg-[#EDF9E8] absolute -right-12 -top-5 blur-sm"></div>
            <div className="flex md:flex-wrap gap-2 overflow-x-scroll no-scrollbar max-md:pl-5 max-md:pr-3">
              {tagSet}
            </div>
          </div>
        </div>
        <div className="w-full pr-[1px] relative overflow-hidden">
          <div className="rounded-xl overflow-hidden max-md:m-2 md:w-[310px] group-hover:bg-black h-[220px] max-md:h-[41vw] relative max-md:aspect-square">
            {imgsrc && (
              <Image
                className="group-hover:opacity-70 group-hover:scale-[105%] object-cover"
                src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
                fill
                alt=""
              />
            )}
          </div>
          <div className="flex gap-x-2 justify-center items-center absolute bottom-0 -left-44 group-hover:left-0 px-5 py-4 text-white text-[20px] max-md:hidden">
            <div>مشاهده بیشتر</div>
            <Image
              className="mt-1.5"
              src={"/pictures/blog/leftarrow.svg"}
              width={16}
              height={1}
              alt=""
              priority={true}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
