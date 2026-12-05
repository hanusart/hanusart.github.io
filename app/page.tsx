import DarJostojo from "./components/landing/DarJostojo";
import MorefiClasses from "./components/landing/MorefiClasses";
import VizhegiHa from "./components/landing/VizhegiHa";
import BlueAd from "./components/landing/BlueAd";
import SefrTaSad from "./components/landing/SefrTaSad";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      <DarJostojo />
      <MorefiClasses />
      <BlueAd />
      <VizhegiHa />
      <SefrTaSad />
    </div>
  );
}
