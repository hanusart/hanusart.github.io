"use client";

import Image from "next/image";
import { useState } from "react";

function SignupButton() {
  const [signup, setSignup] = useState(false);
  const [phone, setPhone] = useState("");
  const [finalPhone, setFinalPhone] = useState("");

  return (
    <>
      <button
        onClick={() => {
          setSignup(true);
        }}
        className="bg-thispurple text-thispink rounded-xl w-[175px] text-center content-center h-fit py-3 text-[18px]"
      >
        ورود / ثبت‌نام
      </button>
      {signup && (
        <div className="fixed top-0 right-0 h-screen w-screen bg-[#471959BF] flex justify-center items-center z-50 text-center">
          <div className="relative bg-white w-[80vw] aspect-[8.4/4] max-w-[1100px] rounded-2xl flex flex-col items-center justify-center px-10 py-10 max-lg:h-fit">
            <div
              className="absolute top-10 left-10 max-md:top-5 max-md:left-5 w-14 max-lg:w-7 aspect-square"
              onClick={() => {
                finalPhone == "" ? setSignup(false) : setFinalPhone("");
              }}
            >
              <Image
                priority={true}
                src={
                  finalPhone == "" ? "/Close-Outline.svg" : "/Back-Outline.svg"
                }
                fill
                alt=""
                className="object-contain"
              />
            </div>
            <div className="h-[160px] aspect-square absolute -mt-52 max-lg:h-[100px] top-28 max-lg:top-36">
              <Image
                priority={true}
                src={"/phone.png"}
                fill
                alt=""
                className="object-contain"
              />
            </div>
            <div className="w-full">
              <div className="my-16 text-[35px] max-lg:my-10 max-lg:text-[18px] opacity-75">
                لطفا شماره موبایل خود را وارد کنید
              </div>
              {finalPhone == "" ? (
                <div className="flex gap-5 w-full justify-center max-lg:flex-col">
                  <input
                    className="w-[60%] max-lg:w-full py-5 bg-[#4719591A]"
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
                    className="bg-thispurple text-[#FFE7EF] rounded-xl px-10 text-[25px] py-3"
                  >
                    تایید
                  </button>
                </div>
              ) : null}
              {finalPhone != "" ? (
                <div className="flex gap-5 max-md:gap-2 w-full px-5 max-md:px-0 justify-center">
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SignupButton;
