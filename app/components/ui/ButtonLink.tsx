type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-soft hover:bg-brand-light",
  outline:
    "border-2 border-brand text-brand hover:bg-brand hover:text-white",
  light: "bg-white text-brand shadow-soft hover:bg-blush",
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
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold transition-colors duration-200 md:text-lg ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
