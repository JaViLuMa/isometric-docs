import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";
import { IsometricRamp } from "isometric-react/isometric-ramp";

const ramps = [
  { direction: "front-left", position: { top: 2, left: -2 } },
  { direction: "front-right", position: { top: -2, left: 2 } },
  { direction: "back-left", position: { top: -2, left: -6 } },
  { direction: "back-right", position: { top: -6, left: -2 } },
] as const;

const sides = [
  { side: "back-left", color: "#3f6fc0" },
  { side: "back-right", color: "#3f6fc0" },
  { side: "front-left", color: "#9ec5fe" },
  { side: "front-right", color: "#6a9be8" },
] as const;

export function RampDirections() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -2, left: -2, elevation: 3 }}
        size={{ width: 4, height: 4 }}
      />
      {ramps.map(({ direction, position }) => (
        <IsometricRamp
          depth={1.5}
          direction={direction}
          key={direction}
          position={position}
          size={{ width: 4, height: 4 }}
        >
          {sides.map(({ side, color }) => (
            <IsometricRamp.Side
              key={side}
              side={side}
              style={{ background: side === direction ? "#f4b860" : color }}
            />
          ))}
        </IsometricRamp>
      ))}
    </Isometric>
  );
}
