"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sendOtp, verifyOtp } from "@/services/otp";
import { useRouter } from "next/navigation";
export default function TopBar({
  username,
  id,
}: {
  username: string;
  id?: number;
}) {
  const [verify, setVerify] = useState(false);
  const [signup, setSignup] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [finalPhone, setFinalPhone] = useState("");
  const router = useRouter();
  return (
    <div className="w-full flex justify-center">
      <div className="flex text-thispurple gap-6 w-full max-w-screen-xl align-middle px-10 max-md:px-5 my-10">
        <Image
          priority={true}
          src={"/logo.png"}
          height={80}
          width={80}
          alt="hanus logo"
        />
        <form className="flex w-full">
          <input
            className="w-full bg-thisextralightpurple h-[80px] placeholder-thislightpurple px-6 rounded-r-2xl rounded-l-none text-[18px]"
            type="search"
            name="searchBox"
            id="searchBox"
            placeholder="جستجو کنید"
          ></input>
          <button
            className="bg-thisextralightpurple h-[80px] rounded-l-2xl cursor-pointer"
            type="submit"
          >
            <Image
              className="mx-7"
              src={"/search.svg"}
              height={20}
              priority={true}
              width={20}
              alt="search icon"
            />
          </button>
        </form>
        <div className="max-md:hidden flex gap-6 text-[20px] font-[600]">
          <Link
            href={"/contact"}
            className="flex items-center justify-center border border-thispurple rounded-2xl w-[175px] text-center content-center"
          >
            مشاوره رایگان
          </Link>
          {username ? (
            <Link
              className="flex items-center justify-center bg-thispink rounded-2xl w-[175px] text-center content-center"
              href={`/profile/${id}`}
            >
              حساب کاربری
            </Link>
          ) : (
            <button
              onClick={() => {
                setSignup(true);
              }}
              className="bg-thispink rounded-2xl w-[175px] text-center content-center"
            >
              ورود / ثبت‌نام
            </button>
          )}
          {signup && (
            <div className="fixed top-0 right-0 h-screen w-screen bg-[#471959BF] flex justify-center items-center z-50 text-center">
              <div className="relative bg-white w-[50vw] aspect-[8.4/4] max-w-[1100px] rounded-2xl flex flex-col items-center justify-center px-10 py-10 max-lg:h-fit">
                <div
                  className="absolute top-10 left-10 w-14 max-lg:w-10 aspect-square"
                  onClick={() => {
                    finalPhone == "" ? setSignup(false) : setFinalPhone("");
                  }}
                >
                  <Image
                    priority={true}
                    src={
                      finalPhone == ""
                        ? "/Close-Outline.svg"
                        : "/Back-Outline.svg"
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
                  {!verify && (
                    <div className="my-16 text-[35px] max-lg:mb-10 max-lg:text-[18px] opacity-75">
                      لطفا شماره موبایل خود را وارد کنید
                    </div>
                  )}
                  {verify && (
                    <div className="my-16 text-[35px] max-lg:mb-10 max-lg:text-[18px] opacity-75">
                      لطفا کد ارسال شده را وارد کنید
                    </div>
                  )}
                  {finalPhone == "" ? (
                    <div className="flex gap-5 w-full justify-center max-lg:flex-col">
                      <input
                        className="w-[60%] max-lg:w-full py-5 bg-[#4719591A]"
                        type="number"
                        name="phone"
                        id=""
                        value={verify ? otp : phone}
                        onChange={(e) => {
                          if (verify) {
                            setOtp(e.target.value);
                          } else {
                            setPhone(e.target.value);
                          }
                          console.log(phone);
                        }}
                      />
                      <button
                        onClick={async () => {
                          if (!verify) {
                            const ok = await sendOtp(phone);
                            if (ok) {
                              setVerify(true);
                            }
                          } else {
                            const ok = await verifyOtp(phone, otp);
                            if (ok) {
                              setSignup(false);
                              setVerify(false);
                              router.refresh();
                            }
                          }
                        }}
                        className="bg-thispurple text-[#FFE7EF] rounded-xl px-10 text-[25px] py-3"
                      >
                        تایید
                      </button>
                    </div>
                  ) : null}
                  {finalPhone != "" ? (
                    <div className="flex gap-5 w-full px-5 justify-center">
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
        </div>
      </div>
    </div>
  );
}
