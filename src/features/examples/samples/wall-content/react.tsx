import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function WallContent() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#ffc9a3"
        orientation="wall-right"
        position={{ top: 4, left: -2 }}
        size={{ width: 12, height: 7 }}
      >
        <IsometricPlane
          color="#ffffff"
          position={{ top: 1.5, left: 1.5 }}
          size={{ width: 4, height: 4 }}
        >
          on the wall
        </IsometricPlane>
        <IsometricPlane
          color="#f4b860"
          position={{ top: 1.5, left: 6.5, elevation: 4 }}
          shadow={{ distance: 2, spacingX: 0, spacingY: 0 }}
          size={{ width: 4, height: 4 }}
        >
          raised
        </IsometricPlane>
      </IsometricPlane>
    </Isometric>
  );
}
