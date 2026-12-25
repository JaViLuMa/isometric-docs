import angularCode from "!!raw-loader!./angular";
import reactCode from "!!raw-loader!./react";
import cssCode from "!!raw-loader!./theming.css";
import { ThemedScene } from "./react";
import type { Sample } from "../../types/sample.types";

export const themingSample: Sample = {
  Preview: ThemedScene,
  files: {
    react: [
      { title: "themed-scene.tsx", language: "tsx", code: reactCode },
      { title: "theming.css", language: "css", code: cssCode },
    ],
    angular: [{ title: "themed-scene.ts", language: "ts", code: angularCode }],
  },
};
