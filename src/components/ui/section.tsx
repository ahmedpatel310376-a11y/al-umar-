import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
  muted?: boolean;
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  muted
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-20 sm:py-28",
        muted && "bg-section dark:bg-white/[0.03]",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          {eyebrow ? (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-heading text-3xl font-bold leading-tight text-navy sm:text-5xl dark:text-white">
            {title}
          </h2>
          {intro ? (
            <p className="mt-5 text-base leading-8 text-steel sm:text-lg dark:text-slate-300">
              {intro}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
