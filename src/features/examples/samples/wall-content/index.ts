import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { WallContent } from "./react";
import type { Sample } from "../../types/sample.types";

export const wallContentSample: Sample = {
  Preview: WallContent,
  files: {
    react: [{ title: "wall-content.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "wall-content.ts", language: "ts", code: angularCode }],
  },
};
