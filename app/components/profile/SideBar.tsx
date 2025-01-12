"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogOut from "./LogOut";
import { useState } from "react";

export default function SideBar({
  id,
  me,
}: {
  id: string;
  me: { mobile?: string; first_name?: string; last_name?: string };
}) {
  const path = usePathname();
  const [showLogout, setLogout] = useState(false);
  return (
    <div className="bg-[#FFE7EF80] p-4 flex flex-col items-center gap-6 rounded-3xl mt-20 h-fit">
      <div className="p-2 rounded-full bg-[#FFE7EF] w-fit -mt-20">
        <Image
          src={"/profile_icons/picture.png"}
          height={100}
          width={100}
          alt=""
          className="rounded-full"
          priority={true}
        />
      </div>
      <div className="text-[20px] font-[600] flex flex-col items-center">
        <div className="">
          {me.first_name || "" + " " + (me.last_name || "")}
        </div>
        <div className="text-thislightpurple">{me.mobile}</div>
      </div>
      <div className="flex md:flex-col gap-y-3 rounded-2xl w-full max-md:flex-wrap justify-between">
        <Items
          link={`/profile/payments`}
          name="پرداخت های شما"
          red={false}
          iconUrl="/profile_icons/graduate.svg"
          active={path.startsWith(`/profile/payments/`)}
          textCSS=""
        />
        <Items
          link={`/profile/${id}`}
          name="کلاس های شما"
          red={false}
          iconUrl="/profile_icons/graduate.svg"
          active={path.startsWith(`/profile/${id}`)}
          textCSS=""
        />
        {/* <Items
          link={`/profile/${id}`}
          name="مشاور شما"
          red={false}
          iconUrl="/profile_icons/user.svg"
          active={false}
          textCSS=""
        /> */}
        {/* <Items
          link={`/profile/transactions/${id}`}
          name="تراکنش‌های شما"
          red={false}
          iconUrl="/profile_icons/card.svg"
          active={path.startsWith("/profile/transactions")}
          textCSS=""
        /> */}
        <Items
          link={`/profile/information/${id}`}
          name="اطلاعات شما"
          red={false}
          iconUrl="/profile_icons/edit.svg"
          active={path.startsWith("/profile/information")}
          textCSS=""
        />
        <Items
          link={`/profile/support/${id}`}
          name="ارتباط با پشتیانی"
          red={false}
          iconUrl="/profile_icons/headset.svg"
          active={path.startsWith("/profile/support")}
          textCSS=""
        />
        <button
          onClick={() => {
            setLogout((current) => !current);
          }}
          className="bg-white/70 flex items-center justify-between px-3 py-4 gap-1 rounded-xl border border-[#FFE7EF] hover:bg-thisextralightpurple ${textCSS} w-full"
        >
          <div className="flex gap-3 items-center w-full">
            <div className="h-[20px] aspect-square relative">
              <Image
                priority={true}
                src={"/profile_icons/logout.svg"}
                fill
                alt=""
              />
            </div>
            <div
              className={`text-[20px] font-[600] text-[#DF5D86] text-nowrap max-md:text-[15px] w-full text-start pl-5`}
            >
              خروج از حساب کاربری
            </div>
          </div>
        </button>
        {showLogout ? (
          <LogOut
            yesToDo={() => {
              setLogout(false);
            }}
            noToDo={() => {
              setLogout(false);
            }}
          />
        ) : null}
      </div>
    </div>
  );
}
function Items({
  link,
  name,
  red,
  iconUrl,
  active,
  textCSS,
}: {
  link: string;
  name: string;
  red: boolean;
  iconUrl: string;
  active: any;
  textCSS: string;
}) {
  return (
    <Link
      href={link}
      className={` flex items-center justify-between px-3 py-4 gap-1 rounded-xl border border-[#FFE7EF] hover:bg-thisextralightpurple ${textCSS} w-full ${
        active ? "bg-[#4719591A]" : "bg-white/70"
      }`}
    >
      <div className="flex gap-3 items-center w-full">
        <div className="h-[20px] aspect-square relative">
          <Image priority={true} src={iconUrl} fill alt="" />
        </div>
        <div
          className={`text-[20px] font-[600] text-thispurple/75 text-nowrap max-md:text-[15px] w-full`}
        >
          {name}
        </div>
      </div>
      <div className="h-3 aspect-square">
        {red ? (
          <div className="bg-red-500 h-full w-full rounded-full"></div>
        ) : null}
      </div>
    </Link>
  );
}
