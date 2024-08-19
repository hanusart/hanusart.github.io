import SideBar from "../components/profile/SideBar";
export default function ProfileLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { id: string }
}) {
  return (
    <div className="relative flex w-full gap-10 max-md:flex-col">
      <SideBar id={params.id}/>
      <>{children}</>
    </div>
  );
}