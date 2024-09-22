import KelasHayeMa from "./menuBar/KelasHayeMa";
import KonkourHonar from "./menuBar/KonkourHonar";
import MoshaverehBarnamehRizi from "./menuBar/MoshaverehBarnamehRizi";
import NavCat from "./NavCat";
import NavItems from "./NavItems";
import AzmoonAmali from "./menuBar/AzmoonAmali";

const Links = () => {
  return (
    <div className="w-screen flex flex-col gap-4 h-fit pb-32 overflow-scroll text-thispurple max-w-screen-xl align-middle px-10 text-[20px] font-[600]">
      <NavItems where="/" text={"خانه"} />
      <NavCat text={"کنکور هنر"} menu={<KonkourHonar />} />
      <NavCat text={"آزمون عملی"} menu={<AzmoonAmali />} />
      <NavCat text={"کلاس‌های ما"} menu={<KelasHayeMa />} />
      <NavCat text={"مشاوره و برنامه‌ریزی"} menu={<MoshaverehBarnamehRizi />} />
      <NavItems where="/ranks" text={"رتبه‌های برتر"} />
      <NavItems where="/blog" text={"بلاگ"} />
      <NavItems where="/store" text={"فروشگاه"} />
      <NavItems where="/about" text={"درباره ما"} />
      <NavItems where="/contact" text={"تماس با ما"} />
    </div>
  );
};

export default Links;
