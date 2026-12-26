import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Roof } from "./react";
import type { Sample } from "../../types/sample.types";

export const roofSample: Sample = {
  Preview: Roof,
  files: {
    react: [{ title: "roof.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "roof.ts", language: "ts", code: angularCode }],
  },
};
