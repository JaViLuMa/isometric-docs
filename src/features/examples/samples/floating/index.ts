import angularCode from "!!raw-loader!./angular";
import cssCode from "!!raw-loader!./floating.css";
import reactCode from "!!raw-loader!./react";
import { Floating } from "./react";
import type { Sample } from "../../types/sample.types";

export const floatingSample: Sample = {
  Preview: Floating,
  files: {
    react: [
      { title: "floating.tsx", language: "tsx", code: reactCode },
      { title: "floating.css", language: "css", code: cssCode },
    ],
    angular: [{ title: "floating.ts", language: "ts", code: angularCode }],
  },
};
