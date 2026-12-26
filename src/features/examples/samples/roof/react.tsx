import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricRoof } from "isometric-react/isometric-roof";

export function Roof() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube
        depth={3}
        position={{ top: -0.5, left: -1 }}
        size={{ width: 7, height: 6 }}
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
      <IsometricRoof
        depth={3}
        direction="front-left"
        position={{ top: -0.5, left: -1, elevation: 5.9 }}
        size={{ width: 7, height: 6 }}
      >
        <IsometricRoof.Side side="front-left" style={{ background: "#f4b860" }}>
          front-left
        </IsometricRoof.Side>
        <IsometricRoof.Side
          side="front-right"
          style={{ background: "#c4c4c4" }}
        />
      </IsometricRoof>
    </Isometric>
  );
}
