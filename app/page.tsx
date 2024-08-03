import DarJostojo from "./components/landing/DarJostojo";
import MorefiClasses from "./components/landing/MorefiClasses";
import AshnaeiBaAsatid from "./components/landing/AshnaeiBaAsatid";
import VizhegiHa from "./components/landing/VizhegiHa";
import AshnaeiMoshaverin from "./components/landing/AshnaeiMoshaveran";
import BlueAd from "./components/landing/BlueAd";
import SefrTaSad from "./components/landing/SefrTaSad";
import RotbeHayeBartar from "./components/landing/RotbeHayeBartar";
import DanestaniHonar from "./components/landing/DanestaniHonar";
export default function Home() {
  return (
    <div className="flex flex-col items-center w-full text-thispurple max-w-screen-xl px-10">
      <DarJostojo/>
      <MorefiClasses/>
      <AshnaeiBaAsatid/>
      <BlueAd/>
      <VizhegiHa/>
      <AshnaeiMoshaverin/>
      <SefrTaSad/>
      <RotbeHayeBartar/>
      <DanestaniHonar/>
    </div>
  );
}
