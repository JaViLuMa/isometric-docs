import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { SideBorders } from "./react";
import type { Sample } from "../../types/sample.types";

export const sideBordersSample: Sample = {
  Preview: SideBorders,
  files: {
    react: [{ title: "side-borders.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "side-borders.ts", language: "ts", code: angularCode }],
  },
};
