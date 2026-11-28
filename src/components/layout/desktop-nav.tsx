import { ArrowRightIcon } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { LogoMark } from "@/components/shared/logo";
import type { NavMenu } from "@/content/home";

type DesktopNavProps = {
  menus: NavMenu[];
};

const MenuPanel = ({ menu }: { menu: NavMenu }) => (
  <div className="grid w-[54rem] grid-cols-[1fr_1fr_17rem] gap-2 p-3">
    {menu.columns.map((column) => (
      <div key={column.title} className="flex flex-col gap-1 p-3">
        <p className="px-2 pb-2 text-small text-muted-foreground">{column.title}</p>
        {column.links.map((link) => (
          <NavigationMenuLink
            key={link.label}
            href={link.href}
            className="flex flex-col items-start gap-0.5 rounded-card px-2 py-2.5"
          >
            <span className="text-body font-medium">{link.label}</span>
            <span className="text-small text-muted-foreground">{link.description}</span>
          </NavigationMenuLink>
        ))}
      </div>
    ))}
    <NavigationMenuLink
      href={menu.feature.href}
      className="dark flex flex-col items-start justify-between gap-6 rounded-card bg-background p-6 text-foreground hover:bg-graphite focus:bg-graphite"
    >
      <LogoMark className="size-8" />
      <span className="flex flex-col gap-2">
        <span className="font-serif text-title">{menu.feature.title}</span>
        <span className="text-body text-muted-foreground">{menu.feature.description}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-body font-medium">
          {menu.feature.cta}
          <ArrowRightIcon className="size-4" aria-hidden />
        </span>
      </span>
    </NavigationMenuLink>
  </div>
);

export const DesktopNav = ({ menus }: DesktopNavProps) => (
  <NavigationMenu align="center" className="hidden lg:flex">
    <NavigationMenuList className="gap-1">
      {menus.map((menu) => (
        <NavigationMenuItem key={menu.label}>
          <NavigationMenuTrigger className="h-10 rounded-full bg-transparent px-4 text-body font-normal hover:bg-accent focus:bg-accent data-popup-open:bg-accent">
            {menu.label}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <MenuPanel menu={menu} />
          </NavigationMenuContent>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
  </NavigationMenu>
);
