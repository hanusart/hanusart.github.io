"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { sendOtp, verifyOtp } from "@/services/otp";

export default function Page() {
  const [verify, setVerify] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [finalPhone, setFinalPhone] = useState("");
  const router = useRouter();
  return (
    <div>
      <div className="text-center aspect-[8.4/4] max-w-[1100px] rounded-2xl flex flex-col items-center justify-center max-lg:h-fit">
        <div className="h-[160px] aspect-square max-lg:h-[100px] relative -mt-4 -mb-8 max-md:-my-10">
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
                className="w-full py-5 bg-[#4719591A]"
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
                      setVerify(false);
                      router.push("/");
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
  );
}
