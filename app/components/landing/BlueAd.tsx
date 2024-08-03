import Image from "next/image";
export default function BlueAd() {
  return (
    <div className="flex w-full mt-20 max-w-screen-xl bg-thislightblue px-10 py-20 rounded-2xl align-middle justify-around">
      <Image src={"/computerworker.png"} height={289} width={359} alt="" />
      <div className="flex flex-col w-[512px] justify-between">
        <div className="text-[30px] text-right font-[500]">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است.
        </div>
        <div className="flex text-[30px] font-[600] gap-5">
          <button className="bg-thispurple px-6 rounded-2xl w-[240px] text-thispink h-[80px]">
            مشاوره رایگان
          </button>
          <button className="border-2 px-6 border-thispurple rounded-2xl w-[210px] h-[80px]">
            درباره ما
          </button>
        </div>
      </div>
    </div>
  );
}
