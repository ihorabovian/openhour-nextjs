import Link from "next/link";

import { Logo, LogoMark } from "@/components/shared/logo";

type StatusScreenProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export const StatusScreen = ({ title, description, children }: StatusScreenProps) => (
  <main className="dark flex min-h-svh flex-col bg-background text-foreground">
    <div className="flex h-header items-center px-5 md:px-gutter">
      <Link href="/" aria-label="Openhour home">
        <Logo />
      </Link>
    </div>
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-5 pb-24 text-center">
      <LogoMark className="size-16 text-foreground/80" />
      <h1 className="max-w-xl text-[2.5rem] leading-[1.05] font-light tracking-[-0.05em] md:text-cta">
        {title}
      </h1>
      <p className="max-w-md text-lead text-balance text-muted-foreground">{description}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>
    </div>
  </main>
);
