"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";
import type { NavMenu } from "@/content/home";

type MobileNavProps = {
  menus: NavMenu[];
  cta: { label: string; href: string };
  login: { label: string; href: string };
};

export const MobileNav = ({ menus, cta, login }: MobileNavProps) => (
  <Sheet>
    <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="lg:hidden" />}>
      <MenuIcon className="size-6" aria-hidden />
      <span className="sr-only">Open menu</span>
    </SheetTrigger>
    <SheetContent side="right" className="dark w-full gap-0 border-none bg-background p-0 text-foreground data-[side=right]:w-full data-[side=right]:sm:max-w-md">
      <div className="flex h-header items-center px-5">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo />
      </div>
      <Accordion className="flex-1 overflow-y-auto px-5">
        {menus.map((menu) => (
          <AccordionItem key={menu.label} value={menu.label}>
            <AccordionTrigger className="py-5 text-title font-light hover:no-underline">
              {menu.label}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="flex flex-col gap-1 pb-4">
                {menu.columns
                  .flatMap((column) => column.links)
                  .map((link) => (
                    <li key={link.label}>
                      <SheetClose
                        nativeButton={false}
                        render={<Link href={link.href} className="block py-2 text-lead text-muted-foreground no-underline! hover:text-foreground" />}
                      >
                        {link.label}
                      </SheetClose>
                    </li>
                  ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="flex flex-col gap-3 p-5">
        <ButtonLink href={cta.href} className="w-full">
          {cta.label}
        </ButtonLink>
        <ButtonLink href={login.href} variant="outline" className="w-full">
          {login.label}
        </ButtonLink>
      </div>
    </SheetContent>
  </Sheet>
);
