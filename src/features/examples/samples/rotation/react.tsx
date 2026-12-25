import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";

export function Rotation() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube
        depth={4}
        rotation={{ from: 0, to: 360, duration: 8 }}
        size={{ width: 4, height: 4 }}
      >
        <IsometricCube.Side side="top" style={{ background: "#f4b860" }}>
          top
        </IsometricCube.Side>
        <IsometricCube.Side side="front-left" style={{ background: "#c9893a" }}>
          front-left
        </IsometricCube.Side>
        <IsometricCube.Side
          side="front-right"
          style={{ background: "#a8702b" }}
        >
          front-right
        </IsometricCube.Side>
        <IsometricCube.Side side="back-left" style={{ background: "#a8702b" }}>
          back-left
        </IsometricCube.Side>
        <IsometricCube.Side side="back-right" style={{ background: "#c9893a" }}>
          back-right
        </IsometricCube.Side>
      </IsometricCube>
    </Isometric>
  );
}
