import { Isometric } from "isometric-react/isometric";
import { IsometricPrism } from "isometric-react/isometric-prism";

const prisms = [
  { topSize: 4, position: { top: 1.75, left: -5.25 } },
  { topSize: 2, position: { top: -1.75, left: -1.75 } },
  { topSize: 0, position: { top: -5.25, left: 1.75 } },
];

const walls = [
  { side: 1, color: "#ffc9a3" },
  { side: 2, color: "#e0a075" },
  { side: 3, color: "#bd7d53" },
  { side: 4, color: "#bd7d53" },
  { side: 5, color: "#e0a075" },
];

export function PrismTops() {
  return (
    <Isometric style={{ position: "relative", height: "14rem" }}>
      {prisms.map(({ topSize, position }) => (
        <IsometricPrism
          depth={4}
          key={topSize}
          position={position}
          sides={5}
          size={4}
          topSize={topSize}
        >
          {walls.map(({ side, color }) => (
            <IsometricPrism.Side
              key={side}
              side={side}
              style={{ background: color }}
            />
          ))}
          <IsometricPrism.Side side="top" style={{ background: "#ffe4d1" }} />
        </IsometricPrism>
      ))}
    </Isometric>
  );
}
