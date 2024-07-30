"use client"
import Image from "next/image";
import parse from "html-react-parser";
import ListPostPreview from "@/app/components/blog/ListPostPreview";
import blogData from "@/blogData.json"
export default function page() {
  const data = blogData[0];
  return (
    <div className="flex w-full max-w-screen-xl justify-between px-10">
        <div className="w-[790px]" key={data.id}>
          <Image
            className="rounded-2xl"
            src={data.imgsrc}
            width={790}
            height={1}
            alt={data.imgname}
          />
          <div className="text-[30px] font-[600] mt-5">{data.title}</div>
          <div className="flex items-center gap-5 text-[20px] font-[500] text-[#47195966] mt-7">
            <div className="px-6 py-1 text-white bg-[#47195966] rounded-full">
              {data.tags[0]}
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={"/pictures/blog/editor.svg"}
                width={28}
                height={1}
                alt=""
              />
              {data.writer}
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={"/pictures/blog/clock.svg"}
                width={28}
                height={1}
                alt=""
              />
              زمان مطالعه: {data.readingTime}{" "}
            </div>
          </div>
          <div className="text-[24px] font-[400] text-[#000000B2] mt-10 leading-[48px]">
            {parse(data.content)}
          </div>
          <div className="flex text-[25px] mt-32 border-t-4 border-[#47195926] gap-3 pt-5">
            دسته‌بندی:
            {data.tags.map((tag, index) => (
              <div
                className="opacity-50 hover:opacity-100 underline cursor-pointer"
                key={index}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      <ListPostPreview />
    </div>
  );
}
