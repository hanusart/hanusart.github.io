import MenuBarTitle from "./MenuBarTitle";
import MenuBarOption from "./MenuBarOption";
import { getMenuMajors } from "@/services/getMenuMajors";
import { MenuItemsType } from "@/Types/MenuItemsType";
// import KonkourHonarData from "@/Data/ReshtehHaData.json";
export default async function KonkourHonar() {
  const options: any = [];
  const data = await getMenuMajors();
  data?.data?.map((item: MenuItemsType) => {
    options.push(
      <MenuBarOption
        key={item.id}
        name={item.attributes.title}
        link={`/konkour/majors/${item.id}`}
        width=" w-[130px] max-md:w-full"
      />
    );
  });
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[810px] max-md:w-fit h-fit max-md:h-[300px] max-md:overflow-y-scroll no-scrollbar max-md:mt-5">
      <MenuBarTitle name="درباره کنکور هنر" link="/konkour" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      {/* <MenuBarTitle name="رشته‌های کنکور هنر" link="" /> */}
      <div className="w-fit h-7 opacity-60 flex items-center gap-3">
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
