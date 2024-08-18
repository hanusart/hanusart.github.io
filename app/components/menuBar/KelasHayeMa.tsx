import MenuBarTitle from "./MenuBarTitle";
export default function KelasHayeMa() {
  return (
    <div className="md:absolute z-50 bg-white top-18 rounded-2xl p-6 drop-shadow-2xl w-[300px] h-fit max-md:mt-5">
      <MenuBarTitle name="کلاس های آنلاین (به زودی)" link="" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      <MenuBarTitle name="کلاس‌های آفلاین" link="/classes/offline" />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      <MenuBarTitle
        name=" کلاس‌های کنکور عملی"
        link="/classes/practical_test"
      />
      <hr className="border my-5 border-thislightpurple rounded-full opacity-60"></hr>
      <MenuBarTitle name="معرفی اساتید" link="/classes/teachers" />
    </div>
  );
}
