import Image from "next/image";
export default function PeopleIntroduction({
  titlePart,
  desc,
  colorCode,
  imgsrc,
}: {
  titlePart: any;
  desc: string;
  colorCode: string;
  imgsrc: string;
}) {
  return (
    <div className={"w-full mt-28"}>
      <div className="flex max-md:flex-col max-md:items-center max-md:px-3">
        <div className="h-[250px] relative aspect-square max-md:h-[150px] max-md:mb-5">
          <div
            className="h-full w-full absolute z-50 mix-blend-color -mb-[250px] rounded-full"
            style={{ backgroundColor: colorCode + "3F" }}
          ></div>
          <Image
            style={{ backgroundColor: colorCode + "3F" }}
            className="rounded-full"
            src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
            priority={true}
            fill
            alt=""
          />
        </div>
        <div
          style={{ borderColor: colorCode }}
          className="flex border-r-4 md:mx-7 pr-7 items-center max-md:border-r-0 max-md:border-b-2 max-md:w-full justify-center max-md:pr-0 max-md:pb-6 max-md:text-center"
        >
          {titlePart}
        </div>
      </div>
      <div
        style={{ borderColor: colorCode }}
        className="text-justify border-r-4 mt-10 max-md:mt-5 leading-[50px] text-[24px] pr-7 max-md:pr-3 max-md:pl-3 text-black/70 max-md:text-[16px] max-md:leading-8 max-md:border-none"
      >
        {desc}
      </div>
    </div>
  );
}
