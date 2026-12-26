import { Isometric } from "isometric-react/isometric";
import { IsometricPolygon } from "isometric-react/isometric-polygon";

const polygons = [
  { sides: 3, position: { top: 2.5, left: -6.5 } },
  { sides: 5, position: { top: -2, left: -2 } },
  { sides: 6, position: { top: -6.5, left: 2.5 } },
];

export function Polygons() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      {polygons.map(({ sides, position }) => (
        <IsometricPolygon
          color="#9ec5fe"
          edge={{ depth: 8, color: "#6a9be8" }}
          key={sides}
          position={position}
          sides={sides}
          size={4}
          style={{ display: "grid", placeItems: "center" }}
        >
          {sides}
        </IsometricPolygon>
      ))}
    </Isometric>
  );
}
