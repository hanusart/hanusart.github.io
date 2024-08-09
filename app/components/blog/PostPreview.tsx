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
        className="px-5 py-1 bg-[#355C4680] text-white text-[16px] text-[500] rounded-full"
        key={tagItem}
      >
        {tagItem}
      </div>
    );
  });
  return (
    <Link href={link}>
      <div className="group flex flex-col items-center justify-between w-[340px] h-[470px] rounded-2xl hover:bg-[#D9FF8E33] p-4 max-md:scale-50 max-md:-mx-24 max-md:-my-28">
        <div className="text-[27px] text-thisdarkgreen font-[600]">{title}</div>
        <div className="w-full pr-[1px] relative overflow-hidden">
          <div className="flex flex-wrap gap-2 mb-4">{tagSet}</div>
          <div className="rounded-xl overflow-hidden bg-black h-fit w-fit">
            <Image className="group-hover:opacity-70"  src={imgsrc} height={1} width={320} alt="" />
          </div>

          <div className="flex gap-x-2 justify-center items-center absolute bottom-0 -left-44 group-hover:left-0 px-5 py-4 text-white text-[20px]">
            <div>مشاهده بیشتر</div>
            <Image
              className="mt-1.5"
              src={"/pictures/blog/leftarrow.svg"}
              width={16}
              height={1}
              alt=""
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
