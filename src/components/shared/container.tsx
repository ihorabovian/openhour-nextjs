import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div">;

export const Container = ({ className, ...props }: ContainerProps) => (
  <div className={cn("mx-auto w-full max-w-site px-5 md:px-gutter", className)} {...props} />
);
