import React from "react";
import { AppLayout } from "~/ui/components/layout/app-layout";

export default function AppLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
