"use client";
import Image from "next/image";
import { useState } from "react";
export default function Signup({ active }: { active: boolean }) {
  const [phone, setPhone] = useState("");
  const [finalPhone, setFinalPhone] = useState("");
  return (
    <>
      {active && (
        <div
          className="fixed top-0 right-0 h-screen w-screen bg-[#471959BF] flex justify-center items-center z-50 text-center"
          onClick={() => {
            active = !active;
          }}
        >
          <div className="bg-white w-[80%] h-[500px] rounded-2xl flex flex-col items-center justify-center p-5 max-md:h-fit">
            <div className="h-[200px] aspect-square relative -mt-52 max-md:h-[100px] max-md:-mt-20">
              <Image priority={true} src={"/phone.png"} fill alt="" objectFit="contain" />
            </div>
            <div className="my-20 text-[25px] max-md:my-10 max-md:text-[18px]">
              لطفا شماره موبایل خود را وارد کنید
            </div>
            {finalPhone == "" ? (
              <div className="flex gap-5 w-full px-5 justify-center max-md:flex-col">
                <input
                  className="w-[50%] max-md:w-full py-5"
                  type="number"
                  name="phone"
                  id=""
                  onChange={(e) => {
                    setPhone(e.target.value);
                    console.log(phone);
                  }}
                />
                <button
                  onClick={() => {
                    setFinalPhone(phone);
                    console.log(finalPhone);
                  }}
                  className="bg-thispurple text-[#FFE7EF] rounded-xl px-10 text-[20px] py-3"
                >
                  تایید
                </button>
              </div>
            ) : null}

            {finalPhone != "" ? (
              <div className="flex gap-5 w-full px-5 justify-center">
                <input type="text" min="0" maxLength={1} />
                <input type="text" min="0" maxLength={1} />
                <input type="text" min="0" maxLength={1} />
                <input type="text" min="0" maxLength={1} />
                <input type="text" min="0" maxLength={1} />
              </div>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
}
