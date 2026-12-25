import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Cylinder } from "./react";
import type { Sample } from "../../types/sample.types";

export const cylinderSample: Sample = {
  Preview: Cylinder,
  files: {
    react: [{ title: "cylinder.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "cylinder.ts", language: "ts", code: angularCode }],
  },
};
