import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricPyramid } from "isometric-react/isometric-pyramid";

const slopeStyle = { display: "grid", placeItems: "end center" };

export function Pyramid() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube
        depth={3}
        position={{ top: -1.5, left: -1.5 }}
        size={{ width: 6, height: 6 }}
      >
        <IsometricCube.Side side="front-left" style={{ background: "#e3e3e3" }}>
          {""}
        </IsometricCube.Side>
        <IsometricCube.Side
          side="front-right"
          style={{ background: "#c4c4c4" }}
        >
          {""}
        </IsometricCube.Side>
      </IsometricCube>
      <IsometricPyramid
        depth={4}
        position={{ top: -1.5, left: -1.5, elevation: 6 }}
        size={{ width: 6, height: 6 }}
      >
        <IsometricPyramid.Side
          side="front-left"
          style={{ ...slopeStyle, background: "#f4b860" }}
        >
          left
        </IsometricPyramid.Side>
        <IsometricPyramid.Side
          side="front-right"
          style={{ ...slopeStyle, background: "#c9893a" }}
        >
          right
        </IsometricPyramid.Side>
      </IsometricPyramid>
    </Isometric>
  );
}
