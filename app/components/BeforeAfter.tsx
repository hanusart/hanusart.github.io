import Link from "next/link";
import Image from "next/image";
export default function BeforeAfter({
  before,
  after,
  category,
}: {
  before: { name: string; link: string };
  after: { name: string; link: string };
  category: string;
}) {
  return (
    <div className="w-full flex justify-between mt-20 max-lg:flex-col gap-y-3">
      <Button
        name={before.name}
        link={before.link}
        rightorleft={"right"}
        category={category}
      />
      <Button
        name={after.name}
        link={after.link}
        rightorleft={"left"}
        category={category}
      />
    </div>
  );
}
function Button({
  link,
  name,
  rightorleft,
  category,
}: {
  link: string;
  name: string;
  rightorleft: "left" | "right";
  category: string;
}) {
  return (
    <>
      {name ? (
        <Link
          href={link}
          className={`bg-[#FFE7EF80] md:text-[22px] px-5 py-3 rounded-2xl min-w-[300px] flex justify-between gap-x-6 ${
            rightorleft == "right" ? " flex-row-reverse " : " text-left "
          }`}
        >
          <div
            className={`w-full leading-9 flex lg:flex-col gap-x-1 ${
              rightorleft == "left" ? "justify-end" : null
            }`}
          >
            <div>{category}</div>
            <div>{name}</div>
          </div>
          <div className="w-10 aspect-square relative">
            <Image src={`/${rightorleft}.svg`} fill alt="" />
          </div>
        </Link>
      ) : null}
    </>
  );
}
