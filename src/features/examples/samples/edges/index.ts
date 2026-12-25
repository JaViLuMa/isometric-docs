import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { Edges } from "./react";
import type { Sample } from "../../types/sample.types";

export const edgesSample: Sample = {
  Preview: Edges,
  files: {
    react: [{ title: "edges.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "edges.ts", language: "ts", code: angularCode }],
  },
};
