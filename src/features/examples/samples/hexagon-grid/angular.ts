import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPolygon } from "isometric-angular/isometric-polygon";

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

@Component({
  selector: "app-hexagon-grid",
  imports: [Isometric, IsometricPolygon],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      @for (hexagon of hexagons; track hexagon.id) {
        <div
          isometric-polygon
          [border]="{ size: 2, color: '#ffffff' }"
          [color]="hexagon.color"
          [position]="hexagon.position"
          [sides]="6"
          [size]="size"
        ></div>
      }
    </div>
  `,
})
export class HexagonGrid {
  protected readonly size = SIZE;

  protected readonly hexagons = hexagons.map(({ column, row, color }) => ({
    id: `${column}-${row}`,
    color,
    position: {
      top: (row + (column % 2) / 2) * ROW_HEIGHT - 6.3,
      left: column * COLUMN_WIDTH - 5,
    },
  }));
}
