import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPolygon } from "isometric-angular/isometric-polygon";

@Component({
  selector: "app-polygons",
  imports: [Isometric, IsometricPolygon],
  styles: `
    .polygon {
      display: grid;
      place-items: center;
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      @for (polygon of polygons; track polygon.sides) {
        <div
          class="polygon"
          isometric-polygon
          color="#9ec5fe"
          [edge]="{ depth: 8, color: '#6a9be8' }"
          [position]="polygon.position"
          [sides]="polygon.sides"
          [size]="4"
        >
          {{ polygon.sides }}
        </div>
      }
    </div>
  `,
})
export class Polygons {
  protected readonly polygons = [
    { sides: 3, position: { top: 2.5, left: -6.5 } },
    { sides: 5, position: { top: -2, left: -2 } },
    { sides: 6, position: { top: -6.5, left: 2.5 } },
  ];
}
