import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Shadows() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricPlane
          color="#f4b860"
          position={{ top: 3, left: 3, elevation: 6 }}
          shadow={{ distance: 3, spacingX: 0.25, spacingY: 0.25 }}
          size={{ width: 4, height: 4 }}
        />
      </IsometricPlane>
    </Isometric>
  );
}
