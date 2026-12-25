import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";
import type { CSSProperties } from "react";

const largeRadius = { "--isometric-plane-radius": "2rem" } as CSSProperties;

export function PlaneRadius() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPlane
        color="#9ec5fe"
        position={{ top: 0.5, left: -6.5 }}
        shape="rounded"
        size={{ width: 6, height: 6 }}
      />
      <IsometricPlane
        color="#9ec5fe"
        position={{ top: -6.5, left: 0.5 }}
        shape="rounded"
        size={{ width: 6, height: 6 }}
        style={largeRadius}
      />
    </Isometric>
  );
}
