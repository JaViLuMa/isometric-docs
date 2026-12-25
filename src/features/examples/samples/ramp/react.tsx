import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricRamp } from "isometric-react/isometric-ramp";

export function Ramp() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube
        depth={3}
        position={{ top: -4, left: -2 }}
        size={{ width: 5, height: 4 }}
      >
        <IsometricCube.Side side="top" style={{ background: "#e3e3e3" }}>
          {""}
        </IsometricCube.Side>
        <IsometricCube.Side
          side="front-right"
          style={{ background: "#c4c4c4" }}
        >
          {""}
        </IsometricCube.Side>
      </IsometricCube>
      <IsometricRamp
        depth={3}
        direction="front-left"
        position={{ top: 0, left: -2 }}
        size={{ width: 5, height: 5 }}
      >
        <IsometricRamp.Side side="front-left" style={{ background: "#f4b860" }}>
          front-left
        </IsometricRamp.Side>
        <IsometricRamp.Side
          side="front-right"
          style={{ background: "#a8702b" }}
        />
      </IsometricRamp>
    </Isometric>
  );
}
