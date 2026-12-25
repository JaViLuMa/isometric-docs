import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Scene } from "./react";
import type { Sample } from "../../types/sample.types";

export const quickStartSample: Sample = {
  Preview: Scene,
  files: {
    react: [{ title: "scene.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "scene.ts", language: "ts", code: angularCode }],
  },
};
