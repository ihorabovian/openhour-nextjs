"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/shared/button-link";
import { StatusScreen } from "@/components/shared/status-screen";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

const ErrorPage = ({ error, retry }: ErrorPageProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      title="Something went wrong"
      description="This page didn’t load the way it should. Try again, or head back to the homepage."
    >
      <title>Something went wrong · Openhour</title>
      <Button size="xl" onClick={retry}>
        Try again
      </Button>
      <ButtonLink href="/" variant="outline">
        Back to homepage
      </ButtonLink>
    </StatusScreen>
  );
};

export default ErrorPage;
