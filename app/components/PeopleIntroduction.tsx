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
      <div className="flex max-md:flex-col max-md:items-center max-md:px-3">
        <div className={"w-fit h-fit rounded-full overflow-hidden max-md:mb-5"}>
          <div
            className="w-[250px] relative aspect-square max-md:w-[150px]"
            style={{ backgroundColor: imgBgColor }}
          >
            <Image
              className={"rounded-full"}
              src={imgsrc}
              priority={true}
              fill
              objectFit="contain"
              alt=""
            />
          </div>
        </div>
        <div
          className={`flex border-r-4 mx-7 pr-7 items-center ${borderColor} max-md:border-r-0 max-md:border-b-2 max-md:w-full justify-center max-md:pr-0 max-md:pb-6`}
        >
          {titlePart}
        </div>
      </div>
      <div
        className={`border-r-4 mt-10 max-md:mt-5 leading-[50px] text-[24px] pr-7 text-black/70 max-md:text-[16px] max-md:leading-8 ${borderColor} max-md:border-none`}
      >
        {desc}
      </div>
    </div>
  );
}
