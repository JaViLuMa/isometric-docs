import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Borders } from "./react";
import type { Sample } from "../../types/sample.types";

export const bordersSample: Sample = {
  Preview: Borders,
  files: {
    react: [{ title: "borders.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "borders.ts", language: "ts", code: angularCode }],
  },
};
