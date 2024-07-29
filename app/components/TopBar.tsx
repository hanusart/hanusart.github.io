import Image from "next/image";
export default function TopBar() {
  return (
    <div className="flex justify-center">
      <div className="flex text-thispurple gap-6 w-full max-w-screen-xl align-middle px-10 my-10">
        <Image src={"/logo.png"} height={80} width={80} alt="hanus logo" />
        <form className="flex w-full">
          <input
            className="w-full bg-thisextralightpurple h-[80px] placeholder-thislightpurple px-6 rounded-r-2xl"
            type="search"
            name="searchBox"
            id="searchBox"
            placeholder="جستجو کنید"
          ></input>
          <button
            className="bg-thisextralightpurple h-[80px] rounded-l-2xl cursor-pointer"
            type="submit"
          >
            <Image
              className="mx-7"
              src={"/search.svg"}
              height={20}
              width={20}
              alt="search icon"
            />
          </button>
        </form>
        <div className="flex gap-6 text-[20px] font-[600]">
          <button className="border px-6 border-thispurple rounded-2xl w-[175px]">
            مشاوره رایگان
          </button>
          <button className="bg-thispink px-6 rounded-2xl w-[175px]">
            ورود / ثبت‌نام
          </button>
        </div>
      </div>
    </div>
  );
}
