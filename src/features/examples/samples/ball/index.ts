import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Ball } from "./react";
import type { Sample } from "../../types/sample.types";

export const ballSample: Sample = {
  Preview: Ball,
  files: {
    react: [{ title: "ball.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "ball.ts", language: "ts", code: angularCode }],
  },
};
