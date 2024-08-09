import Link from "next/link";
export default function Button({
  link,
  name,
  width,
  bgColor,
  textColor,
  borderSetting,
}: {
  link: string;
  name: string;
  width: string;
  bgColor: string;
  textColor: string;
  borderSetting: string;
}) {
  return (
    <Link
      className={`bg-thispurple px-6 rounded-2xl h-[80px] flex justify-center items-center ${width} ${textColor} ${bgColor} ${borderSetting}`}
      href={link}
    >
      {name}
    </Link>
  );
}
