import { Isometric } from "isometric-react/isometric";
import { IsometricPolygon } from "isometric-react/isometric-polygon";

const SIZE = 4;
const COLUMN_WIDTH = SIZE * 0.75;
const ROW_HEIGHT = SIZE * 0.866;

const hexagons = [
  { column: 0, row: 0, color: "#9ec5fe" },
  { column: 0, row: 1, color: "#9ec5fe" },
  { column: 0, row: 2, color: "#ffc9a3" },
  { column: 1, row: 0, color: "#9ec5fe" },
  { column: 1, row: 1, color: "#ffc9a3" },
  { column: 1, row: 2, color: "#f4b860" },
  { column: 2, row: 0, color: "#ffc9a3" },
  { column: 2, row: 1, color: "#f4b860" },
  { column: 2, row: 2, color: "#f4b860" },
];

export function HexagonGrid() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      {hexagons.map(({ column, row, color }) => (
        <IsometricPolygon
          border={{ size: 2, color: "#ffffff" }}
          color={color}
          key={`${column}-${row}`}
          position={{
            top: (row + (column % 2) / 2) * ROW_HEIGHT - 6.3,
            left: column * COLUMN_WIDTH - 5,
          }}
          sides={6}
          size={SIZE}
        />
      ))}
    </Isometric>
  );
}
