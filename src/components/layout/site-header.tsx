import Link from "next/link";

import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";
import { HEADER_CTA, HEADER_LOGIN, NAV_MENUS } from "@/content/home";

import { DesktopNav } from "./desktop-nav";
import { HeaderShell } from "./header-shell";
import { MobileNav } from "./mobile-nav";

export const SiteHeader = () => (
  <HeaderShell>
    <a
      href="#content"
      className="sr-only rounded-button bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50"
    >
      Skip to content
    </a>
    <div className="mx-auto grid h-full max-w-[90rem] grid-cols-[1fr_auto] items-center px-5 md:px-gutter lg:grid-cols-[1fr_auto_1fr]">
      <Link href="/" aria-label="Openhour home" className="justify-self-start">
        <Logo />
      </Link>
      <DesktopNav menus={NAV_MENUS} />
      <div className="flex items-center gap-2 justify-self-end">
        <Link
          href={HEADER_LOGIN.href}
          className="hidden px-4 py-2 text-body hover:underline hover:underline-offset-4 lg:inline-block"
        >
          {HEADER_LOGIN.label}
        </Link>
        <ButtonLink href={HEADER_CTA.href} size="md" className="hidden sm:inline-flex">
          {HEADER_CTA.label}
        </ButtonLink>
        <MobileNav menus={NAV_MENUS} cta={HEADER_CTA} login={HEADER_LOGIN} />
      </div>
    </div>
  </HeaderShell>
);
