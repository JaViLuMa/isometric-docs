import type { FrameworkId } from "@site/src/config/frameworks";
import type { ComponentType } from "react";

export interface SampleFile {
  title: string;
  language: "css" | "ts" | "tsx";
  code: string;
}

export interface Sample {
  Preview: ComponentType;
  files: Record<FrameworkId, SampleFile[]>;
}
