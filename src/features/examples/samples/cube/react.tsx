import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";

export function Cube() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube depth={5} size={{ width: 5, height: 5 }}>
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
      </IsometricCube>
    </Isometric>
  );
}
