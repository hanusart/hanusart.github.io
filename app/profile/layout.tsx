import { cookies } from "next/headers";
import SideBar from "../components/profile/SideBar";
import { getMe } from "@/services/getMe";
export default async function ProfileLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const token = cookies().get("token");
  let me = {};
  if (token) {
    me = await getMe(token?.value);
  }

  return (
    <div className="relative flex w-full gap-10 max-md:flex-col">
      <SideBar id={params.id} me={me} />
      <>{children}</>
    </div>
  );
}
