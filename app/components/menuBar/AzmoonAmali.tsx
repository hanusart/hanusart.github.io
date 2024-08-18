import MenuBarTitle from "./MenuBarTitle";
import MenuBarOption from "./MenuBarOption";
import ReshtehAzmoon from "@/Data/ReshtehAzmoon.json";
export default function KonkourHonar() {
  const options: any = [];
  ReshtehAzmoon.map((item, index) => {
    options.push(
      <MenuBarOption
        key={index}
        name={item.name}
        link={item.link}
        width=" w-[200px]"
      />
    );
  });
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[810px] max-md:w-fit h-fit max-md:h-[300px] overflow-scroll max-md:mt-5">
      <MenuBarTitle name="درباره آزمون عملی" link="/test" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      <MenuBarTitle name="رشته‌های آزمون عملی" link="" />
      <div className="flex flex-wrap justify-between gap-y-2 mt-5">{options}</div>
    </div>
  );
}
