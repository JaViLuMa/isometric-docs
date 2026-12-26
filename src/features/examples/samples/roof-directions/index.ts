import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { RoofDirections } from "./react";
import type { Sample } from "../../types/sample.types";

export const roofDirectionsSample: Sample = {
  Preview: RoofDirections,
  files: {
    react: [{ title: "roof-directions.tsx", language: "tsx", code: reactCode }],
    angular: [
      { title: "roof-directions.ts", language: "ts", code: angularCode },
    ],
  },
};
