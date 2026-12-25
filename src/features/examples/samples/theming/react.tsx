import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricPlane } from "isometric-react/isometric-plane";
import "./theming.css";

export function ThemedScene() {
  return (
    <Isometric
      className="blueprint"
      style={{ position: "relative", height: "18rem" }}
    >
      <IsometricPlane
        className="tile"
        color="#9ec5fe"
        position={{ top: 1, left: -6 }}
        size={{ width: 5, height: 5 }}
      >
        Hover me
      </IsometricPlane>
      <IsometricCube
        depth={5}
        position={{ top: -4, left: 1 }}
        size={{ width: 5, height: 5 }}
      >
        <IsometricCube.Side side="top">top</IsometricCube.Side>
        <IsometricCube.Side side="front-left">front-left</IsometricCube.Side>
        <IsometricCube.Side side="front-right">front-right</IsometricCube.Side>
      </IsometricCube>
    </Isometric>
  );
}
