import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Positioning() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricPlane
          color="#9ec5fe"
          position={{ top: 5 }}
          size={{ width: 5, height: 5 }}
        >
          top
        </IsometricPlane>
        <IsometricPlane
          color="#ffc9a3"
          position={{ left: 5 }}
          size={{ width: 5, height: 5 }}
        >
          left
        </IsometricPlane>
        <IsometricPlane
          color="#f4b860"
          position={{ elevation: 6 }}
          size={{ width: 5, height: 5 }}
        >
          elevation
        </IsometricPlane>
      </IsometricPlane>
    </Isometric>
  );
}
