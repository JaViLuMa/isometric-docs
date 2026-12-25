import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Shadows } from "./react";
import type { Sample } from "../../types/sample.types";

export const shadowsSample: Sample = {
  Preview: Shadows,
  files: {
    react: [{ title: "shadows.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "shadows.ts", language: "ts", code: angularCode }],
  },
};
