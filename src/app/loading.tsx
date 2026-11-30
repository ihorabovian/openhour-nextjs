import { LogoMark } from "@/components/shared/logo";

const Loading = () => (
  <div role="status" className="dark grid min-h-svh place-items-center bg-background text-foreground">
    <LogoMark className="size-14 animate-pulse text-foreground/70 motion-reduce:animate-none" />
    <span className="sr-only">Loading Openhour</span>
  </div>
);

export default Loading;
