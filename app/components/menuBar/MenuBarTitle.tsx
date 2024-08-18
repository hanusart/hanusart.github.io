import Link from "next/link";
export default function MenuBarTitle({
  name,
  link,
}: {
  name: string;
  link: string;
}) {
  return (
    <Link
      onClick={() => {}}
      className="w-fit h-7 opacity-60 flex items-center hover:opacity-100 gap-3"
      href={link}
    >
      <div className="w-2.5 aspect-square bg-thispurple rounded-full mt-1 max-md:w-2"></div>
      <span className="text-nowrap text-[20px] font-[600] max-md:text-[16px]">
        {name}
      </span>
    </Link>
  );
}
