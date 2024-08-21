import { getBlogPosts } from "@/services/getBlogPosts";
import { BlogPostType } from "@/Types/BlogPostType";
import ListPostPreview from "@/app/components/blog/ListPostPreview";
import MarkdownRenderer from "@/app/components/MarkdownRenderer";

import Image from "next/image";
export default async function page({ params }: { params: { id: string } }) {
  const data = await getBlogPosts(params.id);
  const post: BlogPostType = data.data;
  // console.log(data);
  return (
    <div className="flex w-full justify-between gap-8">
      {post && (
        <div className="w-[790px]">
          <Image
            className="rounded-2xl"
            src={
              process.env.NEXT_PUBLIC_API_URL +
              post.attributes.picture.data.attributes.url
            }
            width={790}
            priority={true}
            height={1}
            alt={""}
          />
          <div className="text-[30px] font-[600] mt-5 max-md:text-[20px]">
            {post.attributes.title}
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[20px] max-md:text-[16px] font-[500] text-[#47195966] mt-7">
            <div className="px-6 py-1 text-white bg-[#47195966] rounded-full">
              {post.attributes.tag.data.categories[0]}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-[28px] max-md:w-[20px] relative aspect-square">
                <Image
                  priority={true}
                  src={"/pictures/blog/editor.svg"}
                  fill
                  alt=""
                />
              </div>
              {post.attributes.writer.data.attributes.name}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-[28px] max-md:w-[20px] relative aspect-square">
                <Image
                  priority={true}
                  src={"/pictures/blog/clock.svg"}
                  fill
                  alt=""
                />
              </div>
              زمان مطالعه: {post.attributes.study_time}
            </div>
          </div>
          <div className="text-[24px] font-[400] text-[#000000B2] mt-10 leading-[48px] max-md:text-[18px] max-md:leading-8 text-justify">
            <MarkdownRenderer content={post.attributes.description} />
          </div>
          <div className="flex flex-wrap text-[25px] max-md:text-[18px] text-nowrap mt-32 border-t-4 border-[#47195926] gap-3 pt-5">
            دسته‌بندی:
            {post.attributes.tag.data.categories.map((tag, index) => (
              <div
                className="opacity-50 hover:opacity-100 underline cursor-pointer"
                key={index}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      )}
      <ListPostPreview />
    </div>
  );
}
