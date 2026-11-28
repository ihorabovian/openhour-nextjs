import { cn } from "@/lib/utils";

type SectionTone = "light" | "dark";

type SectionProps = React.ComponentProps<"section"> & {
  tone: SectionTone;
};

export const Section = ({ tone, className, ...props }: SectionProps) => (
  <section
    className={cn(
      "relative bg-background py-16 text-foreground md:py-section",
      tone === "dark" && "dark",
      className,
    )}
    {...props}
  />
);
