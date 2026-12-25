import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { PrismTops } from "./react";
import type { Sample } from "../../types/sample.types";

export const prismTopsSample: Sample = {
  Preview: PrismTops,
  files: {
    react: [{ title: "prism-tops.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "prism-tops.ts", language: "ts", code: angularCode }],
  },
};
