import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { RampDirections } from "./react";
import type { Sample } from "../../types/sample.types";

export const rampDirectionsSample: Sample = {
  Preview: RampDirections,
  files: {
    react: [{ title: "ramp-directions.tsx", language: "tsx", code: reactCode }],
    angular: [
      { title: "ramp-directions.ts", language: "ts", code: angularCode },
    ],
  },
};
