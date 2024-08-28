import { setSecureCookie } from "@/utilities/cookies";
import { cookies } from "next/headers";

async function sendOtp(mobile: string) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/send-otp",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mobile: mobile,
      }),
    }
  );

  return response.ok;
}

async function verifyOtp(mobile: string, otp: string) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/verify-otp",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mobile: mobile,
        otp: otp,
      }),
    }
  );
  if (response.ok) {
    const data = await response.json();
    setSecureCookie("token", data.jwt, 7);
  }
  return response.ok;
}
export { sendOtp, verifyOtp };
