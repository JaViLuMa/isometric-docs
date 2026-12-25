import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Plane() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPlane
        color="#9ec5fe"
        position={{ top: -4, left: -4 }}
        size={{ width: 8, height: 8 }}
      >
        Any content
      </IsometricPlane>
    </Isometric>
  );
}
