import Image from "next/image";
export default function VizhegiHa() {
  return (
    <div className="bg-[#D18BFF59] flex w-full max-w-screen-xl justify-around mt-20 rounded-full py-10 font-[600]">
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
      <div className="flex gap-6 items-center">
        <Image src={imgsrc} width={112} height={100} alt="" />
        <div className="text-right w-[160px] text-[25px] opacity-75">{text}</div>
      </div>
    );
  }