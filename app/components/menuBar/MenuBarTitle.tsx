import Link from "next/link";
export default function MenuBarTitle({
  name,
  link,
}: {
  name: string;
  link: string;
}) {
  return (
    <Link className="w-fit h-7 opacity-60 flex items-center hover:opacity-100 gap-3" href={link}>
      <div className="h-2.5 w-2.5 bg-thispurple rounded-full mt-1"></div>
      <span className="text-nowrap text-[20px] font-[600]">{name}</span>
    </Link>
  );
}
