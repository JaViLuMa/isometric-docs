import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { ShadowAnimation } from "./react";
import type { Sample } from "../../types/sample.types";

export const shadowAnimationSample: Sample = {
  Preview: ShadowAnimation,
  files: {
    react: [
      { title: "shadow-animation.tsx", language: "tsx", code: reactCode },
    ],
    angular: [
      { title: "shadow-animation.ts", language: "ts", code: angularCode },
    ],
  },
};
