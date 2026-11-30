import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/shared/button-link";
import { Logo, LogoMark } from "@/components/shared/logo";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => (
  <main className="dark flex min-h-svh flex-col bg-background text-foreground">
    <div className="flex h-header items-center px-5 md:px-gutter">
      <Link href="/" aria-label="Openhour home">
        <Logo />
      </Link>
    </div>
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-5 pb-24 text-center">
      <LogoMark className="size-16 text-foreground/80" />
      <h1 className="max-w-xl text-[2.5rem] leading-[1.05] font-light tracking-[-0.05em] md:text-cta">
        We&rsquo;re closed on this page
      </h1>
      <p className="max-w-md text-lead text-balance text-muted-foreground">
        The link may be old or mistyped. Head back to the homepage to keep browsing.
      </p>
      <ButtonLink href="/">Back to homepage</ButtonLink>
    </div>
  </main>
);

export default NotFound;
