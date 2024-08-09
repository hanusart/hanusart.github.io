import Image from "next/image";
export default function PeopleIntroduction({
  titlePart,
  desc,
  borderColor,
  imgBgColor,
  imgsrc,
}: {
  titlePart: any;
  desc: string;
  borderColor: string;
  imgBgColor: string;
  imgsrc: string;
}) {
  return (
    <div className={"w-full mt-28"}>
      <div className="flex">
        <div
          className={"w-fit h-fit rounded-full mix-blend-color overflow-hidden"}
        >
          <div
            className={`h-[250px] w-[250px] absolute mix-blend-color -mb-[250px] ${imgBgColor} rounded-full`}
          ></div>
          <Image
            className={`rounded-full ${imgBgColor} `}
            src={imgsrc}
            height={250}
            width={250}
            alt=""
          />
        </div>
        <div className={`flex border-r-4 mr-7 pr-7 items-center ${borderColor}`}>{titlePart}</div>
      </div>
      <div className={`border-r-4 mt-10 leading-[50px] text-[24px] pr-7 text-black/70 ${borderColor}`}>{desc}</div>
    </div>
  );
}
