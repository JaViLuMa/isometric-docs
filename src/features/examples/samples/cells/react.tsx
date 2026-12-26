import { Isometric } from "isometric-react/isometric";
import { getCellPosition } from "isometric-react/isometric-cell";
import { IsometricCylinder } from "isometric-react/isometric-cylinder";
import { IsometricGrid } from "isometric-react/isometric-grid";
import { IsometricPlane } from "isometric-react/isometric-plane";

const TILE = 2;

const cylinders = [
  { id: 1, color: "#f4b860", cell: { x: 0, y: 0 } },
  { id: 2, color: "#ffc9a3", cell: { x: 0, y: 0, z: 1 } },
  { id: 3, color: "#9ec5fe", cell: { x: 3, y: 1 } },
  { id: 4, color: "#9ec5fe", cell: { x: 1, y: 3 } },
];

export function Cells() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#ededed"
        position={{ top: -4, left: -4 }}
        size={{ width: 8, height: 8 }}
      >
        <IsometricGrid
          color="#b3b3b3"
          size={TILE}
          sizeMultiplier={{ width: 4, height: 4 }}
        />
        {cylinders.map(({ id, color, cell }) => (
          <IsometricCylinder
            color={color}
            depth={TILE}
            key={id}
            position={getCellPosition(cell, TILE)}
            size={TILE}
          />
        ))}
      </IsometricPlane>
    </Isometric>
  );
}
