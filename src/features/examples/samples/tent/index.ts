import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Tent } from "./react";
import type { Sample } from "../../types/sample.types";

export const tentSample: Sample = {
  Preview: Tent,
  files: {
    react: [{ title: "tent.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "tent.ts", language: "ts", code: angularCode }],
  },
};
