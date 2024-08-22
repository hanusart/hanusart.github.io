import MenuBarTitle from "./MenuBarTitle";
export default function MoshaverehBarnamehRizi() {
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[300px] h-fit max-md:mt-5">
      <MenuBarTitle name="مشاوره تیم هانوس" link="/advising" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      {/* <MenuBarTitle name="مشاوره تلفنی رایگان" link="" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      <MenuBarTitle name="انتخاب رشته" link="" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr> */}
      <MenuBarTitle name="معرفی تیم مشاوره" link="/advising/introductions" />
    </div>
  );
}
