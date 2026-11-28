"use client";

import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

const SOLID_AFTER_PX = 40;

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

const getIsScrolled = () => window.scrollY > SOLID_AFTER_PX;
const getServerIsScrolled = () => false;

type HeaderShellProps = {
  children: React.ReactNode;
};

export const HeaderShell = ({ children }: HeaderShellProps) => {
  const isScrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, getServerIsScrolled);

  return (
    <header
      data-scrolled={isScrolled}
      className={cn(
        "dark fixed inset-x-0 top-0 z-40 h-header text-foreground transition-colors duration-300",
        isScrolled ? "bg-background" : "bg-transparent",
      )}
    >
      {children}
    </header>
  );
};
