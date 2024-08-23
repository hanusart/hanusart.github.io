import Link from "next/link";
import Image from "next/image";
export default function Slide({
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
        className="px-5 py-1 bg-[#ffffff2b] text-white text-[16px] text-[500] rounded-full max-md:text-[10px]"
        key={tagItem}
      >
        {tagItem}
      </div>
    );
  });
  return (
    <Link href={link}>
      <div className="group relative flex flex-col justify-between max-w-[1200px] w-screen max-h-[790px] h-[100vw] overflow-hidden bg-black">
        <Image
          className="absolute opacity-40"
          src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
          priority={true}
          alt=""
          objectFit="cover"
          fill
        />
        <div className="flex justify-between md:p-16 items-end bottom-0 absolute w-full max-md:py-10 max-md:px-20">
          <div className="z-10 text-white">
            <div className="text-[40px] text-[600] max-w-[550px] max-md:text-[20px]">
              {title}
            </div>
            <div className="text-[25px] text-[500] opacity-50 mt-4 max-w-[450px] max-md:text-[16px]">
              {desc}
            </div>
            <div className="text-[16px] opacity-90 flex flex-wrap gap-2 mt-8">
              {tagSet}
            </div>
          </div>
          <div className="px-10 py-2 bg-white w-fit h-fit rounded-full text-[25px] max-md:hidden">
            مطالعه بیشتر
          </div>
        </div>
      </div>
    </Link>
  );
}
