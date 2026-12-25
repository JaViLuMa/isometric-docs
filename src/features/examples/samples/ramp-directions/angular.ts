import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";
import {
  IsometricRamp,
  IsometricRampSide,
} from "isometric-angular/isometric-ramp";
import type { Position } from "isometric-angular";
import type {
  RampDirection,
  RampSides,
} from "isometric-angular/isometric-ramp";

@Component({
  selector: "app-ramp-directions",
  imports: [Isometric, IsometricPlane, IsometricRamp, IsometricRampSide],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -2, left: -2, elevation: 3 }"
        [size]="4"
      ></div>
      @for (ramp of ramps; track ramp.direction) {
        <div
          isometric-ramp
          [depth]="1.5"
          [direction]="ramp.direction"
          [position]="ramp.position"
          [size]="4"
        >
          @for (item of sides; track item.side) {
            <div
              [isometricRampSide]="item.side"
              [style.background]="
                item.side === ramp.direction ? '#f4b860' : item.color
              "
            ></div>
          }
        </div>
      }
    </div>
  `,
})
export class RampDirections {
  readonly ramps: { direction: RampDirection; position: Position }[] = [
    { direction: "front-left", position: { top: 2, left: -2 } },
    { direction: "front-right", position: { top: -2, left: 2 } },
    { direction: "back-left", position: { top: -2, left: -6 } },
    { direction: "back-right", position: { top: -6, left: -2 } },
  ];

  readonly sides: { side: RampSides; color: string }[] = [
    { side: "back-left", color: "#3f6fc0" },
    { side: "back-right", color: "#3f6fc0" },
    { side: "front-left", color: "#9ec5fe" },
    { side: "front-right", color: "#6a9be8" },
  ];
}
