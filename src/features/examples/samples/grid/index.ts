import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Grid } from "./react";
import type { Sample } from "../../types/sample.types";

export const gridSample: Sample = {
  Preview: Grid,
  files: {
    react: [{ title: "grid.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "grid.ts", language: "ts", code: angularCode }],
  },
};
