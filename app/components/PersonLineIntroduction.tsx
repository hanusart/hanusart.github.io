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
      <div className="w-[250px] aspect-square relative max-md:w-[140px]">
        <div
          className="aspect-square w-full absolute mix-blend-color -mb-[250px] rounded-full"
          style={{ backgroundColor: colorCode + "3F" }}
        ></div>
        <Image
          style={{ backgroundColor: colorCode + "3F" }}
          className="rounded-full"
          src={imgsrc}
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
        <div className="text-[20px] font-[600] max-md:text-[16px]">{name}</div>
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
