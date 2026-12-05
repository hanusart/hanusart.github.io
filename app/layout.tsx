import type { Metadata } from "next";
import "./globals.css";

import Intro from "./components/Intro";
import TopBar from "./components/TopBar";
import BottomBar from "./components/BottomBar";

export const metadata: Metadata = {
  title: "گروه کنکور هنر هانوس",
  description: "گروه کنکور هنر هانوس",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="w-screen overflow-x-hidden m-0 p-0">
      <body className="w-screen overflow-x-hidden flex flex-col items-center">
        <Intro />
        <TopBar />
        <div className="flex flex-col items-center justify-center mt-10 text-thispurple w-full max-w-screen-xl px-10 max-md:pt-10 max-md:px-5">
          {children}
        </div>
        <BottomBar />
      </body>
    </html>
  );
}
