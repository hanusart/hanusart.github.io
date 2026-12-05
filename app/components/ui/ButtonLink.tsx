type Variant = "primary" | "outline" | "lime";

const styles: Record<Variant, string> = {
  primary:
    "border-brand bg-brand text-white shadow-[4px_4px_0_0_#D18BFF] hover:shadow-[7px_7px_0_0_#D18BFF]",
  outline:
    "border-brand bg-white text-brand shadow-pop-sm hover:shadow-pop",
  lime: "border-brand bg-lime text-brand shadow-pop-sm hover:shadow-pop",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 px-6 py-3 text-base font-bold transition duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none md:text-lg ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
