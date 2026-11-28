import Link from "next/link";
import type { VariantProps } from "class-variance-authority";
import { ArrowRightIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants> & {
    hasArrow?: boolean;
  };

export const ButtonLink = ({
  variant,
  size = "xl",
  hasArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) => (
  <Link className={cn(buttonVariants({ variant, size }), className)} {...props}>
    {children}
    {hasArrow ? <ArrowRightIcon data-icon="inline-end" aria-hidden /> : null}
  </Link>
);

type ArrowLinkProps = React.ComponentProps<typeof Link>;

export const ArrowLink = ({ className, children, ...props }: ArrowLinkProps) => (
  <Link
    className={cn(
      "group/arrow inline-flex items-center gap-1.5 text-lead font-medium underline-offset-4 hover:underline",
      className,
    )}
    {...props}
  >
    {children}
    <ArrowRightIcon
      className="size-4 transition-transform group-hover/arrow:translate-x-0.5"
      aria-hidden
    />
  </Link>
);
