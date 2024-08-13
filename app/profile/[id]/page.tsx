import NoClass from "@/app/components/profile/NoClass";
import RegisteredClasses from "@/app/components/profile/RegisteredClasses";
export default function page({ params }: { params: { id: string } }) {
  const hasClass = true;
  return (
    <div className="w-full text-[20px] text-black">
      {hasClass ? <RegisteredClasses /> : <NoClass />}
    </div>
  );
}
