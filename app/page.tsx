import Hero from "./components/sections/Hero";
import Features from "./components/sections/Features";
import Classes from "./components/sections/Classes";
import Teachers from "./components/sections/Teachers";
import Advising from "./components/sections/Advising";
import Advisors from "./components/sections/Advisors";
import FullPackage from "./components/sections/FullPackage";
import Majors from "./components/sections/Majors";
import CallToAction from "./components/sections/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Classes />
      <Teachers />
      <Advising />
      <Advisors />
      <FullPackage />
      <Majors />
      <CallToAction />
    </>
  );
}
