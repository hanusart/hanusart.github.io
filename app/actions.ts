"use server";

import { updateUser } from "@/services/updateUser";

async function handleUserInfo(data: FormData) {
  console.log("inside handleUserInfo", data);

  await updateUser(data);
}

export { handleUserInfo };
