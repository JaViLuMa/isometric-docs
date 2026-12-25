import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Pyramid } from "./react";
import type { Sample } from "../../types/sample.types";

export const pyramidSample: Sample = {
  Preview: Pyramid,
  files: {
    react: [{ title: "pyramid.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "pyramid.ts", language: "ts", code: angularCode }],
  },
};
