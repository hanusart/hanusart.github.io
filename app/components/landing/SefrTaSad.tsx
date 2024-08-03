import Image from "next/image";
export default function SefrTaSad() {
  return (
    <div className="flex flex-col items-center justify-center bg-[#7DBEFF1A] w-[100dvw] py-20">
      <div className="flex gap-x-12">
        <div className="w-[650px]">
          <div className="text-[48px] font-[600]">پکیج صفر تا صد کنکور هنر</div>
          <div className="text-thislightpurple text-[35px] font-[400] mt-8 w-[600px]">
            فقط{" "}
            <span className="font-[600] text-thispurple ">با روزی ۹۰ دقیقه</span>{" "}
            مطالعه و دیدن ویدئوها، به بهترین نتیجه در کنکور هنر خواهید رسید.
          </div>
          <div className="flex flex-col mt-10 gap-y-7">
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
        <Image src={"/konkour.png"} width={500} height={458} alt="" />
      </div>
      <div className="flex text-[30px] gap-5 mt-16 font-[600]">
        <button className="bg-thispurple rounded-2xl w-[380px] text-thispink h-[80px]">
          خرید پکیج
        </button>
        <button className="border-2 border-thispurple rounded-2xl w-[277px] h-[80px]">
          ارتباط با مشاور
        </button>
      </div>
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-5 items-center">
      <Image src={imgsrc} width={30} height={30} alt=""/>
      <div className="text-[30px] font-[500]">{text}</div>
    </div>
  );
}
