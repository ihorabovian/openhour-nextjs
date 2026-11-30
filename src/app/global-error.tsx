"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { StatusScreen } from "@/components/shared/status-screen";
import { FONT_VARIABLES } from "@/lib/fonts";

import "./globals.css";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

const GlobalError = ({ error, retry }: GlobalErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={`${FONT_VARIABLES} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <title>Something went wrong · Openhour</title>
        <StatusScreen
          title="Something went wrong"
          description="Openhour hit an unexpected error. Try again in a moment."
        >
          <Button size="xl" onClick={retry}>
            Try again
          </Button>
        </StatusScreen>
      </body>
    </html>
  );
};

export default GlobalError;
