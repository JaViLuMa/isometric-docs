import { Isometric } from "isometric-react/isometric";
import { IsometricRoof } from "isometric-react/isometric-roof";

const roofs = [
  {
    direction: "front-left",
    gable: "front-right",
    position: { top: 1, left: -7 },
  },
  {
    direction: "front-right",
    gable: "front-left",
    position: { top: -7, left: 1 },
  },
] as const;

export function RoofDirections() {
  return (
    <Isometric style={{ position: "relative", height: "15rem" }}>
      {roofs.map(({ direction, gable, position }) => (
        <IsometricRoof
          depth={3}
          direction={direction}
          key={direction}
          position={position}
          size={{ width: 6, height: 6 }}
        >
          <IsometricRoof.Side
            side={direction}
            style={{ background: "#f4b860" }}
          >
            {direction}
          </IsometricRoof.Side>
          <IsometricRoof.Side side={gable} style={{ background: "#9ec5fe" }} />
        </IsometricRoof>
      ))}
    </Isometric>
  );
}
