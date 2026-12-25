import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Ramp } from "./react";
import type { Sample } from "../../types/sample.types";

export const rampSample: Sample = {
  Preview: Ramp,
  files: {
    react: [{ title: "ramp.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "ramp.ts", language: "ts", code: angularCode }],
  },
};
