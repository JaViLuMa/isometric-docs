import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Lift } from "./react";
import type { Sample } from "../../types/sample.types";

export const liftSample: Sample = {
  Preview: Lift,
  files: {
    react: [{ title: "lift.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "lift.ts", language: "ts", code: angularCode }],
  },
};
