import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import { LampSwitch } from "./react";
import type { Sample } from "../../types/sample.types";

export const htmlElementsSample: Sample = {
  Preview: LampSwitch,
  files: {
    react: [{ title: "lamp-switch.tsx", language: "tsx", code: reactCode }],
    angular: [{ title: "lamp-switch.ts", language: "ts", code: angularCode }],
  },
};
