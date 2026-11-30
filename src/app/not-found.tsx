import type { Metadata } from "next";

import { ButtonLink } from "@/components/shared/button-link";
import { StatusScreen } from "@/components/shared/status-screen";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => (
  <StatusScreen
    title="We’re closed on this page"
    description="The link may be old or mistyped. Head back to the homepage to keep browsing."
  >
    <ButtonLink href="/">Back to homepage</ButtonLink>
  </StatusScreen>
);

export default NotFound;
