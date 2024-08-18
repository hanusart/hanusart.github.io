import Link from "next/link";
export default function MenuBarOption({
  name,
  link,
  width,
}: {
  name: string;
  link: string;
  width: string;
}) {
  return (
    <Link
      onClick={() => {}}
      className={
        "group/item h-fit opacity-60 flex items-center hover:opacity-100 gap-2" +
        width
      }
      href={link}
    >
      <div className="h-2 w-0 group-hover/item:w-2 bg-thispurple rounded-full mt-1"></div>
      <span className="text-nowrap text-[16px] max-md:text-[12px] font-[500]">
        {name}
      </span>
    </Link>
  );
}
