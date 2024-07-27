import Image from "next/image";
export default function SefrTaSad() {
  return (
    <div className="flex flex-col items-center justify-center bg-[#7DBEFF1A] w-full py-20">
      <div className="flex gap-x-12">
        <div className="w-[500px]">
          <div className="text-[30px] font-bold">پکیج صفر تا صد کنکور هنر</div>
          <div className="text-thislightpurple text-[20px]">
            فقط{" "}
            <span className="font-black text-thispurple">با روزی ۹۰ دقیقه</span>{" "}
            مطالعه و دیدن ویدئوها، به بهترین نتیجه در کنکور هنر خواهید رسید.
          </div>
          <div className="flex flex-col mt-10 gap-y-5">
            <Points
              text="محتوای کامل  ویدئویی ۴ درس کنکور هنر"
              imgsrc="/play-alt.svg"
            />
            <Points
              text="۱۸۵ جلسه تدریس بر اساس متود‌های مدرن آموزشی"
              imgsrc="/book.svg"
            />
            <Points
              text="۹۰ دقیقه آموزش به صورت روزانه با بازدهی بالا "
              imgsrc="/clock-three.svg"
            />
          </div>
        </div>
        <Image src={"/konkour.png"} width={350} height={350} alt="" />
      </div>
      <div className="flex text-[30px] gap-5 mt-10">
        <button className="bg-thispurple px-6 rounded-2xl w-[400px] text-thispink h-[80px]">
          خرید پکیج
        </button>
        <button className="border px-6 border-thispurple rounded-2xl w-[300px] h-[80px]">
          ارتباط با مشاور
        </button>
      </div>
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-3">
      <Image src={imgsrc} height={25} width={25} alt="" />
      <div className="text-[20px]">{text}</div>
    </div>
  );
}
