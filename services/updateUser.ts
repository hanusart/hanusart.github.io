import { cookies } from "next/headers";
import { getMe } from "./getMe";
import { redirect } from "next/navigation";
async function updateUser(formData: any) {
  const token = cookies().get("token");
  if (!token) {
    return "No token found";
  }
  const me = await getMe(token.value);
  const data = {
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    birth_year: formData.get("birth_year"),
    birth_month: formData.get("birth_month"),
    birth_day: formData.get("birth_day"),
    province: formData.get("province"),
    city: formData.get("city"),
    mobile2: formData.get("mobile2"),
    parent_mobile_number: formData.get("parent_mobile_number"),
    email: formData.get("email"),
    previous_konkur_year: formData.get("previous_konkur_year"),
    high_school_major: formData.get("high_school_major"),
    quota_type: formData.get("quota_type"),
    target_major: formData.get("target_major"),
  };
  console.log("inside update user", data);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/users/${me.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.value}`,
      },
      body: JSON.stringify(data),
    }
  );
  if (response.status===200) {
    redirect(`/profile/${me.id}`)
  } 
}

export { updateUser };
