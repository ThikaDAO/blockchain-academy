import React from "react";
import { StudioLayout } from "~/components/layout/studio-layout";
import { RequireOperator } from "~/components/auth/require-operator";

export default function StudioLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireOperator>
      <StudioLayout>{children}</StudioLayout>
    </RequireOperator>
  );
}
