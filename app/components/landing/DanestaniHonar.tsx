import PostPreview from "../blog/PostPreview";
import Link from "next/link";
import { BlogPostType } from "@/Types/BlogPostType";
import { getBlogPosts } from "@/services/getBlogPosts";
export default async function DanestaniHonar() {
  const prepre:any[] = [];
  // for (let i = 1; i < 4; i++) {
  //   const post: { data: BlogPostType } = await getBlogPosts(i.toString());
  //   const posttag = [];
  //   posttag.push(post.data.attributes.tag.data.categories[0]);
  //   prepre.push(
  //     <PostPreview
  //       key={post.data.id}
  //       link={`/blog/post/${post.data.id}`}
  //       title={post.data.attributes.title}
  //       tags={posttag}
  //       imgsrc={post.data.attributes.picture.data.attributes.url}
  //     />
  //   );
  // }
  return (
    <div className="bg-thislightgreen text-thisdarkgreen mt-20 w-dvw h-fit flex flex-col items-center px-10">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center mt-20">
        دانستنی های هنر
      </div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex md:justify-around max-md:justify-center mt-10 w-full max-w-[1300px] flex-wrap gap-y-4">
        {prepre}
      </div>
      <Link
        href={"/blog"}
        className="flex text-[25px] text-[#355C4680] font-[600] w-full justify-end my-10 max-w-[1200px]"
      >
        <div className="flex items-center gap-2 max-md:scale-75 max-md:-ml-8">
          <div>مشاهده بیشتر</div>
          <svg
            width="25"
            height="20"
            viewBox="0 0 41 35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M37.6228 20.0806L9.05135 20.0806L18.4513 29.409C18.7191 29.6726 18.9317 29.9862 19.0768 30.3317C19.2218 30.6772 19.2965 31.0478 19.2965 31.4221C19.2965 31.7964 19.2218 32.167 19.0768 32.5126C18.9317 32.8581 18.7191 33.1717 18.4513 33.4353C17.916 33.9633 17.1919 34.2598 16.4371 34.2598C15.6822 34.2598 14.9581 33.9633 14.4228 33.4353L2.16563 21.2431C1.09253 20.1846 0.486299 18.7468 0.479919 17.2453C0.493824 15.7536 1.09947 14.3274 2.16563 13.2757L14.4228 1.08362C14.6892 0.821114 15.0051 0.613252 15.3524 0.471898C15.6997 0.330544 16.0717 0.258467 16.4472 0.259783C16.8226 0.2611 17.1941 0.335785 17.5404 0.479572C17.8867 0.623358 18.2011 0.833432 18.4656 1.0978C18.7302 1.36216 18.9396 1.67565 19.0821 2.02035C19.2245 2.36505 19.2971 2.73421 19.2958 3.10676C19.2945 3.47932 19.2192 3.84796 19.0743 4.19165C18.9294 4.53534 18.7177 4.84735 18.4513 5.10985L9.05135 14.4099L37.6228 14.4099C38.3805 14.4099 39.1073 14.7086 39.6431 15.2403C40.1789 15.7721 40.4799 16.4933 40.4799 17.2453C40.4799 17.9972 40.1789 18.7184 39.6431 19.2502C39.1073 19.7819 38.3805 20.0806 37.6228 20.0806Z"
              fill="#355C4680"
            />
          </svg>
        </div>
      </Link>
    </div>
  );
}
