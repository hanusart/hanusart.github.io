import Image from "next/image";

function NavCat({ text, menu }: { text: string; menu: any }) {
  return (
    <div className="group relative flex flex-col w-fit">
      <div className="flex items-center cursor-pointer gap-2 text-thislightpurple hover:text-thispurple h-full">
        <span>{text}</span>
        <Image
          className="mt-2"
          src={"/arrow.svg"}
          priority={true}
          height={6}
          width={10}
          alt=""
        />
      </div>
      <span className="hidden group-hover:block">{menu}</span>
    </div>
  );
}

export default NavCat;
