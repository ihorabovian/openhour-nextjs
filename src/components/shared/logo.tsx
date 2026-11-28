import { cn } from "@/lib/utils";

type LogoMarkProps = React.ComponentProps<"svg">;

export const LogoMark = ({ className, ...props }: LogoMarkProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className={cn("size-7", className)}
    aria-hidden
    {...props}
  >
    <path d="M19.8 7.5A9 9 0 1 1 12 3" />
    <path d="M12 7.5V12l3.2 2" />
    <circle cx={19.8} cy={7.5} r={1.6} className="fill-lamp stroke-none" />
  </svg>
);

type LogoProps = {
  className?: string;
};

export const Logo = ({ className }: LogoProps) => (
  <span className={cn("inline-flex items-center gap-2", className)}>
    <LogoMark />
    <span className="text-[1.375rem] font-medium tracking-[-0.04em]">openhour</span>
  </span>
);
