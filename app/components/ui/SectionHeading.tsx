import { Squiggle } from "./Doodles";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "lilac",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "lilac" | "lime" | "rose" | "sky";
  className?: string;
}) {
  const sticker = {
    lilac: "bg-lilac text-white",
    lime: "bg-lime text-brand",
    rose: "bg-rose text-white",
    sky: "bg-sky text-white",
  }[tone];
  const line = {
    lilac: "text-lilac",
    lime: "text-lime",
    rose: "text-rose",
    sky: "text-sky",
  }[tone];
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <span
          className={`inline-block -rotate-3 rounded-lg px-3 py-1 text-sm font-bold shadow-sm ${sticker}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-black leading-tight md:text-[2.6rem]">
        {title}
      </h2>
      <Squiggle className={`mx-auto mt-3 h-4 w-28 ${line}`} />
      {subtitle && (
        <p className="mt-4 text-base leading-8 opacity-75 md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
