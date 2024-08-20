import Image from "next/image";
export default function VizhegiHa() {
  return (
    <div className="bg-[#D18BFF59] flex w-full max-w-screen-xl justify-around mt-20 rounded-full py-10 font-[600] max-md:flex-col max-md:rounded-xl max-md:gap-y-5 items-center max-md:mt-10">
      <Property
        imgsrc="/pictures/property/check.svg"
        text="تایید شده توسط وزارت علوم"
      />
      <Property
        imgsrc="/pictures/property/graduate.svg"
        text="۵۰۰+ هنرجو موفق هانوسی"
      />
      <Property
        imgsrc="/pictures/property/laptop.svg"
        text="زیر نظر مشاورین و اساتید برتر"
      />
    </div>
  );
}

function Property({ text, imgsrc }: { text: string; imgsrc: string }) {
    return (
      <div className="flex gap-6 items-center max-md:px-5">
        <div className="w-[112px] aspect-square relative max-md:w-20">
          <Image priority={true} src={imgsrc} fill alt="" />
        </div>
        <div className="text-right w-[160px] text-[25px] opacity-75 max-md:text-[20px]">{text}</div>
      </div>
    );
  }