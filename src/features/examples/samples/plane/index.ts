import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Plane } from "./react";
import type { Sample } from "../../types/sample.types";

export const planeSample: Sample = {
  Preview: Plane,
  files: {
    react: [{ title: "plane.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "plane.ts", language: "ts", code: angularCode }],
  },
};
