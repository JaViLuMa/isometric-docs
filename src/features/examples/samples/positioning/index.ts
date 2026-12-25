import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Positioning } from "./react";
import type { Sample } from "../../types/sample.types";

export const positioningSample: Sample = {
  Preview: Positioning,
  files: {
    react: [{ title: "positioning.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "positioning.ts", language: "ts", code: angularCode }],
  },
};
