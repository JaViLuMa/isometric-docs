import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";

export function OpenBox() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricCube depth={5} size={{ width: 5, height: 5 }}>
        <IsometricCube.Side side="bottom" style={{ background: "#d9d9d9" }}>
          bottom
        </IsometricCube.Side>
        <IsometricCube.Side side="back-left" style={{ background: "#9ec5fe" }}>
          back-left
        </IsometricCube.Side>
        <IsometricCube.Side side="back-right" style={{ background: "#ffc9a3" }}>
          back-right
        </IsometricCube.Side>
      </IsometricCube>
    </Isometric>
  );
}
