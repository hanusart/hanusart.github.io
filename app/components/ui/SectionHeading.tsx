export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-lilac/20 px-4 py-1 text-sm font-semibold text-brand-light">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-8 text-brand/70 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
