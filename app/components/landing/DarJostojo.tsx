import Image from "next/image";
export default function DarJostojo() {
  return (
    <div className="bg-navbarpink w-full rounded-2xl flex px-10 py-20 max-w-screen-xl mt-10">
      <div className="flex flex-col text-right justify-between">
        <div>
          <div className="text-[60px]">هانوس در جست و جوی هنرمندان آینده</div>
          <div className="text-[30px] text-thislightpurple">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </div>
        </div>
        <div className="flex text-[30px] gap-5">
          <button className="bg-thispurple px-6 rounded-2xl w-[175px] text-thispink h-[80px]">
            ثبت‌نام
          </button>
          <button className="border px-6 border-thispurple rounded-2xl w-[175px] h-[80px]">
            درباره ما
          </button>
        </div>
      </div>
      <Image
        className="-ml-20"
        src={"/study.png"}
        height={460}
        width={612}
        alt=""
      />
    </div>
  );
}
