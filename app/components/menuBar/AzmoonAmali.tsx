import MenuBarTitle from "./MenuBarTitle";
import MenuBarOption from "./MenuBarOption";
import { getMenuPExams } from "@/services/getMenuPExams";
import { MenuItemsType } from "@/Types/MenuItemsType";
// import ReshtehAzmoon from "@/Data/ReshtehAzmoon.json";
export default async function KonkourHonar() {
  const options: any = [];
  const data: { data: MenuItemsType[] } = await getMenuPExams();
  data?.data?.map((item, index) => {
    options.push(
      <MenuBarOption
        key={index}
        name={"آزمون عملی " + item.attributes.title}
        link={`/test/majors/${item.id}`}
        width=" w-[200px]"
      />
    );
  });
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[810px] max-md:w-fit h-fit max-md:h-[300px] max-md:overflow-y-scroll no-scrollbar max-md:mt-5">
      <MenuBarTitle name="درباره آزمون عملی" link="/test" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      {/* <MenuBarTitle name="رشته‌های آزمون عملی" link="" /> */}
      <div className="w-fit h-7 opacity-60 flex items-center gap-3">
        <div className="w-2.5 aspect-square bg-thispurple rounded-full mt-1 max-md:w-2"></div>
        <span className="text-nowrap text-[20px] font-[600] max-md:text-[16px]">
          رشته‌های آزمون عملی
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-y-2 mt-5">
        {options}
      </div>
    </div>
  );
}
