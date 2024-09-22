import type { Metadata } from "next";
import "./globals.css";

import Intro from "./components/Intro";
import TopBar from "./components/TopBar";
import NavBar from "./components/NavBar";
import BottomBar from "./components/BottomBar";
import SideNav from "./components/SideNav";
import AddressBar from "./components/AddressBar";
import { cookies } from "next/headers";
import { getMe } from "@/services/getMe";
import Links from "./components/Links";

export const metadata: Metadata = {
  title: "گروه کنکور هنر هانوس",
  description: "گروه کنکور هنر هانوس",
  // viewport:
  //   "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = cookies().get("token");
  let username = "";
  let id = null;
  if (token) {
    const me = await getMe(token.value);
    username = me?.username;
    id = me?.id;
  }

  return (
    <html lang="en" dir="rtl" className="w-screen overflow-x-hidden m-0 p-0">
      <body className="w-screen overflow-x-hidden flex flex-col items-center">
        <Intro />
        <TopBar id={id} username={username} />
        <NavBar />
        <SideNav links={<Links />} />
        {/* <AddressBar /> */}
        <div className="flex flex-col items-center justify-center mt-10 text-thispurple w-full max-w-screen-xl px-10 max-md:pt-10 max-md:px-5">
          {children}
        </div>
        {/* <BottomBar /> */}
      </body>
    </html>
  );
}
