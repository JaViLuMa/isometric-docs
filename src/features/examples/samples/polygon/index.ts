import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Polygons } from "./react";
import type { Sample } from "../../types/sample.types";

export const polygonSample: Sample = {
  Preview: Polygons,
  files: {
    react: [{ title: "polygons.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "polygons.ts", language: "ts", code: angularCode }],
  },
};
