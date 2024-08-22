import MenuBarTitle from "./MenuBarTitle";
import MenuBarOption from "./MenuBarOption";
import KonkourHonarData from "@/Data/ReshtehHaData.json";
export default function KonkourHonar() {
  const options: any = [];
  KonkourHonarData.map((item, index) => {
    options.push(
      <MenuBarOption
        key={index}
        name={item.name}
        link={item.link}
        width=" w-[130px] max-md:w-full"
      />
    );
  });
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[810px] max-md:w-fit h-fit max-md:h-[300px] max-md:overflow-y-scroll max-md:mt-5">
      <MenuBarTitle name="درباره کنکور هنر" link="/konkour" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      {/* <MenuBarTitle name="رشته‌های کنکور هنر" link="" /> */}
      <div
        className="w-fit h-7 opacity-60 flex items-center gap-3"
      >
        <div className="w-2.5 aspect-square bg-thispurple rounded-full mt-1 max-md:w-2"></div>
        <span className="text-nowrap text-[20px] font-[600] max-md:text-[16px]">
          رشته‌های کنکور هنر
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-y-2 mt-5">
        {options}
      </div>
    </div>
  );
}
