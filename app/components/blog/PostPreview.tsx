import Link from "next/link";
import Image from "next/image";
export default function PostPreview({
  link,
  title,
  desc,
  tags,
  imgsrc,
}: {
  link: string;
  title: string;
  desc: string;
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
    <Link href={link}>
      <div className="group flex flex-col gap-y-2 items-center max-w-[340px] h-fit rounded-2xl hover:bg-[#D9FF8E33] p-2 max-md:flex-row-reverse w-full max-md:gap-x-4">
        <div className="h-[200px] py-2 flex flex-col justify-between w-full max-md:h-[150px]">
          <div className="text-[27px] text-thisdarkgreen font-[600] max-md:text-[15px]">{title}</div>
          <div className="flex flex-wrap gap-2">{tagSet}</div>
        </div>
        <div className="w-full pr-[1px] relative overflow-hidden max-md:w-">
          <div className="rounded-xl overflow-hidden bg-black w-full h-[220px] max-md:h-[150px] relative max-md:aspect-square">
            <Image className="group-hover:opacity-70"  src={imgsrc} fill alt="" objectFit="cover"/>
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
