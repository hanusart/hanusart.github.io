import NoInformation from "@/app/components/profile/NoInformation";
import UserInfo from "@/app/components/profile/UserInfo";
import { getMe } from "@/services/getMe";
import { cookies } from "next/headers";
export default async function page({ params }: { params: { id: string } }) {
  let hasInfo = false;
  const token = cookies().get("token");
  let me: { first_name?: string } = {};
  if (token) {
    me = await getMe(token.value);
    if (me?.first_name) {
      hasInfo = true;
    }
    console.log("me is", me);
  }
  return (
    <div className="w-full text-[20px] text-black">
      {hasInfo ? <UserInfo me={me} /> : <NoInformation />}
    </div>
  );
}
