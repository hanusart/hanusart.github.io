import Image from "next/image";
export default function PersonLineIntroduction({
  name,
  imgsrc,
  university,
  field,
  bgColor,
  borderColor,
  role,
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  bgColor: string;
  borderColor: string;
  role: string;
}) {
  return (
    <div className="group mb-40">
      <div
        className={`h-[250px] w-[250px] absolute mix-blend-color -mb-[250px] ${bgColor} rounded-full`}
      ></div>
      <Image
        className={`rounded-full ${bgColor}`}
        src={imgsrc}
        height={250}
        width={250}
        alt=""
      />
      <div
        className={`flex flex-col mr-10 border-r-[3px] pr-5 m-[-60px] absolute z-10 ${borderColor}`}
      >
        <div className="h-[80px] w-1"></div>
        <div className="text-[20px] font-[600]">{name}</div>
        <div className="text-[15px] font-[400] opacity-50 mt-2">
          {role}
        </div>
        <div className="text-[15px] font-[400] opacity-50 h-0 overflow-hidden group-hover:h-12 group-hover:mt-4">
          <div>{field}</div>
          <div>{university}</div>
        </div>

      </div>
    </div>
  );
}
