import { setSecureCookie } from "@/utilities/cookies";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function LogOut({
  yesToDo,
  noToDo,
}: {
  yesToDo: any;
  noToDo: any;
}) {
  return (
    <div className="fixed top-0 right-0 h-screen w-screen bg-[#471959BF] flex justify-center items-center z-50 text-center">
      <div className="bg-white w-[80%] h-[500px] rounded-2xl flex flex-col items-center justify-center p-5 max-md:h-fit">
        <div className="h-[200px] aspect-square relative -mt-52 max-md:h-[100px] max-md:-mt-20">
          <Image
            priority={true}
            src={"/exit.png"}
            fill
            alt=""
            className="object-contain"
          />
        </div>
        <div className="my-20 text-[25px] max-md:my-10">
          آیا میخواهید از حساب کاربری خود خارج شوید؟
        </div>
        <YesOrNo yesToDo={yesToDo} noToDo={noToDo} />
      </div>
    </div>
  );
}
function YesOrNo({ yesToDo, noToDo }: { yesToDo: any; noToDo: any }) {
  const router = useRouter();
  return (
    <div className="h-[80px] max-md:h-fit flex justify-between text-[25px] max-md:text-[18px] gap-2 max-md:w-full">
      <div
        onClick={() => {
          noToDo();
        }}
        className="cursor-pointer flex h-full rounded-xl w-[483px] items-center justify-center py-3 max-md:w-full bg-thispurple text-thispink "
      >
        خیر
      </div>
      <div
        onClick={() => {
          setSecureCookie("token", "", 0);
          router.push("/");
          router.refresh();
          yesToDo();
        }}
        className="cursor-pointer flex h-full rounded-xl w-[483px] items-center justify-center py-3 max-md:w-full bg-[#FFE7EF] text-[#DF5D86]"
      >
        بله
      </div>
    </div>
  );
}
