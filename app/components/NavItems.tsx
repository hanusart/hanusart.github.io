import clsx from "clsx";
import Link from "next/link";

function NavItems({ text, where }: { text: string; where: string }) {
  return (
    <Link
      href={where}
      className={clsx(
        "flex items-center cursor-pointer border-thispurple align-middle text-thislightpurple",
        { "text-thispurple": false }
      )}
    >
      <span>{text}</span>
    </Link>
  );
}

export default NavItems;
