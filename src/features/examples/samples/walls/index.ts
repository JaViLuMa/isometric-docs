import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Walls } from "./react";
import type { Sample } from "../../types/sample.types";

export const wallsSample: Sample = {
  Preview: Walls,
  files: {
    react: [{ title: "walls.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "walls.ts", language: "ts", code: angularCode }],
  },
};
