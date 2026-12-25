import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricPlane } from "isometric-react/isometric-plane";
import "isometric-react/isometric.css";

export function Scene() {
  return (
    <Isometric style={{ position: "relative", height: "20rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricCube
          depth={4}
          position={{ top: 3, left: 3 }}
          size={{ width: 4, height: 4 }}
        >
          <IsometricCube.Side side="top" style={{ background: "#f4b860" }}>
            top
          </IsometricCube.Side>
          <IsometricCube.Side
            side="front-left"
            style={{ background: "#c9893a" }}
          >
            left
          </IsometricCube.Side>
          <IsometricCube.Side
            side="front-right"
            style={{ background: "#a8702b" }}
          >
            right
          </IsometricCube.Side>
        </IsometricCube>
      </IsometricPlane>
    </Isometric>
  );
}
