import Image from "next/image";
import Link from "next/link";
import { getBlogPosts } from "@/services/getBlogPosts";
import { BlogPostType } from "@/Types/BlogPostType";
export default async function ListPostPreview() {
  const data = await getBlogPosts();
  return (
    <div className="h-fit w-[380px] flex flex-col bg-[#FFE7EF80] px-5 rounded-2xl max-md:hidden divide-y divide-solid divide-[#47195926]">
      {data.data.map((item: BlogPostType) => (
        <div key={item.id}>
          <ListItem
            imgsrc={item.attributes.picture.data.attributes.url}
            link={`/blog/post/${item.id}`}
            title={item.attributes.title}
            tag={item.attributes.tag.data.categories[0]}
          />
        </div>
      ))}
    </div>
  );
}
function ListItem({
  imgsrc,
  link,
  title,
  tag,
}: {
  imgsrc: string;
  link: string;
  title: string;
  tag: string;
}) {
  return (
    <Link href={link} className="flex py-5">
      <div className="min-w-[113px] relative aspect-square">
        <Image
          className="rounded-xl"
          src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
          priority={true}
          fill
          alt=""
          objectFit="cover"
        />
      </div>
      <div className="py-1 pr-5 flex flex-col justify-between">
        <div className="text-[15px] font-[600]">{title}</div>
        <div className="text-[15px] font-[400] opacity-50">{tag}</div>
      </div>
    </Link>
  );
}
