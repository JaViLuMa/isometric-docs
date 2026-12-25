import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Cube } from "./react";
import type { Sample } from "../../types/sample.types";

export const cubeSample: Sample = {
  Preview: Cube,
  files: {
    react: [{ title: "cube.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "cube.ts", language: "ts", code: angularCode }],
  },
};
