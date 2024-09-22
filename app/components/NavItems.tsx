import clsx from "clsx";

function NavItems({ text, where }: { text: string; where: string }) {
  return (
    <a
      href={where}
      className={clsx(
        "flex items-center cursor-pointer border-thispurple align-middle text-thislightpurple",
        { "text-thispurple": false }
      )}
    >
      <span>{text}</span>
    </a>
  );
}

export default NavItems;
