import Image from "next/image";
import Link from "next/link";
import blogData from "@/Data/blogData.json";
export default function ListPostPreview() {
  return (
    <div className="h-fit w-[380px] flex flex-col bg-[#FFE7EF80] p-5 gap-8 rounded-2xl -mb-6 max-md:hidden">
      {blogData.map((item) => (
        <div key={item.id}>
          <ListItem
            imgsrc={item.imgsrc}
            link={item.link}
            title={item.title}
            tag={item.tags[0]}
          />
          <div className="h-0.5 w-full bg-[#47195926] mt-8 rounded-full"></div>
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
    <Link href={link} className="flex">
      <Image
        className="rounded-2xl"
        src={imgsrc}
        priority={true}
        height={1}
        width={113}
        alt=""
      />
      <div className="py-1 pr-5 flex flex-col justify-between">
        <div className="text-[15px] font-[600]">{title}</div>
        <div className="text-[15px] font-[400] opacity-50">{tag}</div>
      </div>
    </Link>
  );
}
