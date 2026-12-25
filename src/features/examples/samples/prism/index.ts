import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Prism } from "./react";
import type { Sample } from "../../types/sample.types";

export const prismSample: Sample = {
  Preview: Prism,
  files: {
    react: [{ title: "prism.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "prism.ts", language: "ts", code: angularCode }],
  },
};
