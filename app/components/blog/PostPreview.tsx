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
      <div className="group flex flex-col justify-between w-[340px] h-[470px] rounded-2xl hover:bg-[#D9FF8E33] p-4">
        <div className="text-[27px] text-[600] text-thisdarkgreen">{title}</div>
        <div className="relative overflow-hidden">
          <div className="flex flex-wrap gap-2 mb-4">{tagSet}</div>
          <Image
            className="rounded-xl"
            src={imgsrc}
            height={1}
            width={320}
            alt=""
          />
          <div className="absolute bottom-0 -left-32 group-hover:left-0 px-5 py-4 text-white text-[20px]">
            مشاهده بیشتر
          </div>
        </div>
      </div>
    </Link>
  );
}
