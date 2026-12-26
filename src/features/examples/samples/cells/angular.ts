import { Component } from "@angular/core";
import { getCellPosition, Isometric } from "isometric-angular";
import { IsometricCylinder } from "isometric-angular/isometric-cylinder";
import { IsometricGrid } from "isometric-angular/isometric-grid";
import { IsometricPlane } from "isometric-angular/isometric-plane";

const TILE = 2;

const cylinders = [
  { id: 1, color: "#f4b860", cell: { x: 0, y: 0 } },
  { id: 2, color: "#ffc9a3", cell: { x: 0, y: 0, z: 1 } },
  { id: 3, color: "#9ec5fe", cell: { x: 3, y: 1 } },
  { id: 4, color: "#9ec5fe", cell: { x: 1, y: 3 } },
];

@Component({
  selector: "app-cells",
  imports: [Isometric, IsometricCylinder, IsometricGrid, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#ededed"
        [position]="{ top: -4, left: -4 }"
        [size]="8"
      >
        <div
          isometric-grid
          color="#b3b3b3"
          [size]="tile"
          [sizeMultiplier]="{ width: 4, height: 4 }"
        ></div>
        @for (cylinder of cylinders; track cylinder.id) {
          <div
            isometric-cylinder
            [color]="cylinder.color"
            [depth]="tile"
            [position]="cylinder.position"
            [size]="tile"
          ></div>
        }
      </div>
    </div>
  `,
})
export class Cells {
  protected readonly tile = TILE;

  protected readonly cylinders = cylinders.map(({ id, color, cell }) => ({
    id,
    color,
    position: getCellPosition(cell, TILE),
  }));
}
