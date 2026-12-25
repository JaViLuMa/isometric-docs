import { Isometric } from "isometric-react/isometric";
import { IsometricBall } from "isometric-react/isometric-ball";
import { IsometricCylinder } from "isometric-react/isometric-cylinder";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Cylinder() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricCylinder
          color="#f4b860"
          depth={3}
          position={{ top: 5.5, left: 2.5 }}
          size={4}
        >
          <IsometricBall
            color="#ffc9a3"
            position={{ top: 1, left: 1 }}
            size={2}
          />
        </IsometricCylinder>
        <IsometricCylinder
          color="#9ec5fe"
          depth={2}
          position={{ top: 0.5, left: 5.5, elevation: 6 }}
          shadow={{ distance: 3, spacingX: 0, spacingY: 0 }}
          size={3}
        />
      </IsometricPlane>
    </Isometric>
  );
}
