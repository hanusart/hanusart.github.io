import Image from "next/image";
export default function PhoneField() {
  return (
    <div className="bg-[#7DBEFF1A] flex w-full mb-10 max-md:mb-20 rounded-2xl justify-between items-center p-20 max-md:p-10 max-md:flex-col-reverse">
      <div className="flex flex-col h-fit gap-y-10 md:w-[700px]">
        <div className="w-[525px] text-[25px] font-[500] max-md:text-center max-md:w-full max-md:text-[18px]">
          برای درخواست مشاوره از تیم هانوس شماره تماس خود را وارد کنید. اپراتور
          های ما در سریع ترین زمان ممکن با شما تماس خواهند گرفت.
        </div>
        <div className="flex gap-5 w-full justify-center max-md:flex-col">
          <input
            className="w-full py-5 #4719591A bg-[#4719591A]"
            type="number"
            name="phone"
            id=""
          />
          <button
            className="bg-thispurple text-[#FFE7EF] rounded-xl px-8 text-[30px] py-3 max-md:text-[20px]"
          >
            ثبت‌شماره
          </button>
        </div>
      </div>
      <div className="relative h-[400px] max-md:h-[60vw] aspect-square md:-ml-32 md:-my-32 max-md:-mt-32">
        <Image
          src="/pictures/InfoBoxPic/InfoBoxPic00.png"
          fill
          alt=""
          objectFit="contain"
        />
      </div>
    </div>
  );
}
