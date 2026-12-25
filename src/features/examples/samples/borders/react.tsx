import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricPlane } from "isometric-react/isometric-plane";

const sideStyle = { background: "#ffffff" };

export function Borders() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        border={{ size: 4, style: "dashed", color: "#3f6fc0" }}
        color="#9ec5fe"
        position={{ top: 1, left: -6 }}
        size={{ width: 5, height: 5 }}
      />
      <IsometricCube
        border={{ size: 2, color: "#f4b860" }}
        depth={5}
        position={{ top: -4, left: 1 }}
        size={{ width: 5, height: 5 }}
      >
        <IsometricCube.Side side="top" style={sideStyle}>
          top
        </IsometricCube.Side>
        <IsometricCube.Side side="front-left" style={sideStyle}>
          front-left
        </IsometricCube.Side>
        <IsometricCube.Side side="front-right" style={sideStyle}>
          front-right
        </IsometricCube.Side>
      </IsometricCube>
    </Isometric>
  );
}
