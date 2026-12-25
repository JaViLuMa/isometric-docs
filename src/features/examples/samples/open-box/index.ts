import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { OpenBox } from "./react";
import type { Sample } from "../../types/sample.types";

export const openBoxSample: Sample = {
  Preview: OpenBox,
  files: {
    react: [{ title: "open-box.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "open-box.ts", language: "ts", code: angularCode }],
  },
};
