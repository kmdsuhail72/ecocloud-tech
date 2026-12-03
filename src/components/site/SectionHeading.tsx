import { cn } from "@/lib/utils";

export function SectionHeading({ title, sub, className }: { title: string; sub?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 md:flex-row md:items-end md:justify-between", className)}>
      <h2 className="heading-underline text-3xl font-extrabold sm:text-[34px]">{title}</h2>
      {sub && <p className="max-w-md text-muted-foreground md:text-right">{sub}</p>}
    </div>
  );
}
