import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Rotation } from "./react";
import type { Sample } from "../../types/sample.types";

export const rotationSample: Sample = {
  Preview: Rotation,
  files: {
    react: [{ title: "rotation.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "rotation.ts", language: "ts", code: angularCode }],
  },
};
