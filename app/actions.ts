"use server";

import { updateUser } from "@/services/updateUser";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function handleUserInfo(data: FormData) {
  console.log("inside handleUserInfo", data);

  await updateUser(data);
}

async function startPayment(data:any) {
  console.log("inside startPayment", data);
  const token = cookies().get("token");

  if (!token) return "user not login";

  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/payment/start",
    {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token.value}`,
      },
      body: JSON.stringify({
        amount: 1000000,
        description: "پرداخت مهم",
        email: "pjsofts@gmail.com", // Optional
        mobile: "09396056870", // Optio
      }),
    }
  );
  const data2 = await response.json();
  console.log("data2 is", data2);
  redirect(data2.url)
}

export { handleUserInfo, startPayment };
