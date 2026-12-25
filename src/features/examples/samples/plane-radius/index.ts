import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { PlaneRadius } from "./react";
import type { Sample } from "../../types/sample.types";

export const planeRadiusSample: Sample = {
  Preview: PlaneRadius,
  files: {
    react: [{ title: "plane-radius.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "plane-radius.ts", language: "ts", code: angularCode }],
  },
};
