import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricPrism,
  IsometricPrismSide,
} from "isometric-angular/isometric-prism";

@Component({
  selector: "app-prism-tops",
  imports: [Isometric, IsometricPrism, IsometricPrismSide],
  template: `
    <div isometric-root style="position: relative; height: 14rem">
      @for (prism of prisms; track prism.topSize) {
        <div
          isometric-prism
          [depth]="4"
          [position]="prism.position"
          [sides]="5"
          [size]="4"
          [topSize]="prism.topSize"
        >
          @for (wall of walls; track wall.side) {
            <div
              [isometricPrismSide]="wall.side"
              [style.background]="wall.color"
            ></div>
          }
          <div isometricPrismSide="top" style="background: #ffe4d1"></div>
        </div>
      }
    </div>
  `,
})
export class PrismTops {
  readonly prisms = [
    { topSize: 4, position: { top: 1.75, left: -5.25 } },
    { topSize: 2, position: { top: -1.75, left: -1.75 } },
    { topSize: 0, position: { top: -5.25, left: 1.75 } },
  ];

  readonly walls = [
    { side: 1, color: "#ffc9a3" },
    { side: 2, color: "#e0a075" },
    { side: 3, color: "#bd7d53" },
    { side: 4, color: "#bd7d53" },
    { side: 5, color: "#e0a075" },
  ];
}
