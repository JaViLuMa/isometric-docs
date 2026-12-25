import { Isometric } from "isometric-react/isometric";
import { IsometricBall } from "isometric-react/isometric-ball";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Ball() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricBall
          color="#f4b860"
          position={{ top: 5, left: 1 }}
          shadow={{ distance: 0, spacingX: 0, spacingY: 0 }}
          size={4}
        />
        <IsometricBall
          color="#9ec5fe"
          position={{ top: 1, left: 6, elevation: 6 }}
          shadow={{ distance: 3, spacingX: 0, spacingY: 0 }}
          size={3}
        />
      </IsometricPlane>
    </Isometric>
  );
}
