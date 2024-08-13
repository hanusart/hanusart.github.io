import NoInformation from "@/app/components/profile/NoInformation";
import UserInfo from "@/app/components/profile/UserInfo";
export default function page({ params }: { params: { id: string } }) {
  const hasInfo = true;
  return (
    <div className="w-full text-[20px] text-black">
      {hasInfo ? <UserInfo /> : <NoInformation />}
    </div>
  );
}
