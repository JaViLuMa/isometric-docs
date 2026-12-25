import { IsometricCube } from "isometric-react/isometric-cube";
import type { ComponentProps } from "react";

const TONES = {
  amber: { top: "#f4b860", left: "#c9893a", right: "#a8702b" },
  peach: { top: "#ffc9a3", left: "#e0a075", right: "#bd7d53" },
  white: { top: "#ffffff", left: "#e3e3e3", right: "#c4c4c4" },
  light: { top: "#fff6d6", left: "#ffe9a8", right: "#ffdf85" },
} as const;

interface BlockProps extends ComponentProps<typeof IsometricCube> {
  tone: keyof typeof TONES;
}

export function Block({ tone, ...props }: BlockProps) {
  const { top, left, right } = TONES[tone];

  return (
    <IsometricCube {...props}>
      <IsometricCube.Side side="top" style={{ background: top }}>
        {""}
      </IsometricCube.Side>
      <IsometricCube.Side side="front-left" style={{ background: left }}>
        {""}
      </IsometricCube.Side>
      <IsometricCube.Side side="front-right" style={{ background: right }}>
        {""}
      </IsometricCube.Side>
    </IsometricCube>
  );
}
