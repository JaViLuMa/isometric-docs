import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Walls() {
  return (
    <Isometric style={{ position: "relative", height: "20rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -4, left: -4 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricPlane
          color="#9ec5fe"
          orientation="wall-left"
          size={{ width: 10, height: 6 }}
        />
        <IsometricPlane
          color="#ffc9a3"
          orientation="wall-right"
          size={{ width: 10, height: 6 }}
        />
      </IsometricPlane>
    </Isometric>
  );
}
