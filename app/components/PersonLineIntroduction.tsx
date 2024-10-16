import Image from "next/image";
export default function PersonLineIntroduction({
  name,
  imgsrc,
  university,
  field,
  colorCode,
  role,
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  colorCode: string;
  role: string;
}) {
  return (
    <div className="group mb-40 max-md:mb-32">
      <div className="h-[250px] relative aspect-square max-md:h-[150px]">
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
        className="flex flex-col mr-10 border-r-[3px] pr-5 max-md:pr-3 m-[-60px] absolute z-10 max-md:mr-3 max-md:w-32"
        style={{ borderColor: colorCode }}
      >
        <div className="h-[80px] w-1"></div>
        <div className="text-[20px] font-[600] max-md:text-[16px] text-nowrap">{name}</div>
        <div className="text-[17px] font-[400] mt-2 max-md:text-[14px] opacity-50">
          {role}
        </div>
        <div className="text-[17px] font-[400] h-0 max-md:hidden overflow-hidden group-hover:h-12 group-hover:mt-4 max-md:h-12 max-md:mt-4">
          <div>{field}</div>
          <div>{university}</div>
        </div>
      </div>
    </div>
  );
}
