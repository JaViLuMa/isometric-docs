import type { FrameworkId } from "@site/src/config/frameworks";
import type { ReactNode } from "react";

interface FrameworkProps {
  id: FrameworkId;
  children: ReactNode;
}

export function Framework({ id, children }: FrameworkProps) {
  return <div data-framework-content={id}>{children}</div>;
}
