import SideBar from "../components/profile/SideBar";
export default function ProfileLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { id: string }
}) {
  return (
    <div className="flex w-full max-w-screen-xl px-10 gap-10">
      <SideBar id={params.id}/>
      <>{children}</>
    </div>
  );
}