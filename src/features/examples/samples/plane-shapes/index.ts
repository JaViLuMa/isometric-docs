import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { PlaneShapes } from "./react";
import type { Sample } from "../../types/sample.types";

export const planeShapesSample: Sample = {
  Preview: PlaneShapes,
  files: {
    react: [{ title: "plane-shapes.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "plane-shapes.ts", language: "ts", code: angularCode }],
  },
};
