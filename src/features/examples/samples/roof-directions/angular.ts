import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricRoof,
  IsometricRoofSide,
} from "isometric-angular/isometric-roof";
import type { Position } from "isometric-angular";
import type {
  RoofDirection,
  RoofSides,
} from "isometric-angular/isometric-roof";

@Component({
  selector: "app-roof-directions",
  imports: [Isometric, IsometricRoof, IsometricRoofSide],
  template: `
    <div isometric-root style="position: relative; height: 15rem">
      @for (roof of roofs; track roof.direction) {
        <div
          isometric-roof
          [depth]="3"
          [direction]="roof.direction"
          [position]="roof.position"
          [size]="6"
        >
          <div [isometricRoofSide]="roof.direction" style="background: #f4b860">
            {{ roof.direction }}
          </div>
          <div [isometricRoofSide]="roof.gable" style="background: #9ec5fe"></div>
        </div>
      }
    </div>
  `,
})
export class RoofDirections {
  readonly roofs: {
    direction: RoofDirection;
    gable: RoofSides;
    position: Position;
  }[] = [
    {
      direction: "front-left",
      gable: "front-right",
      position: { top: 1, left: -7 },
    },
    {
      direction: "front-right",
      gable: "front-left",
      position: { top: -7, left: 1 },
    },
  ];
}
