import { Isometric } from "isometric-react/isometric";
import { IsometricPyramid } from "isometric-react/isometric-pyramid";

const sideStyle = { background: "#ffffff" };

export function SideBorders() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPyramid
        border={{ size: 2, color: "#f4b860" }}
        depth={6}
        position={{ top: -2, left: -2 }}
        size={{ width: 7, height: 7 }}
      >
        <IsometricPyramid.Side side="front-left" style={sideStyle} />
        <IsometricPyramid.Side
          border={{ size: 4, style: "dashed", color: "#6a9be8" }}
          side="front-right"
          style={sideStyle}
        />
      </IsometricPyramid>
    </Isometric>
  );
}
