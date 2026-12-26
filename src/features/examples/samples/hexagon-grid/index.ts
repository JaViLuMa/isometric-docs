import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { HexagonGrid } from "./react";
import type { Sample } from "../../types/sample.types";

export const hexagonGridSample: Sample = {
  Preview: HexagonGrid,
  files: {
    react: [{ title: "hexagon-grid.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "hexagon-grid.ts", language: "ts", code: angularCode }],
  },
};
