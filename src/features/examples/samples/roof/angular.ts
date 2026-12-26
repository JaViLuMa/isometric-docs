import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import {
  IsometricRoof,
  IsometricRoofSide,
} from "isometric-angular/isometric-roof";

@Component({
  selector: "app-roof",
  imports: [
    Isometric,
    IsometricCube,
    IsometricCubeSide,
    IsometricRoof,
    IsometricRoofSide,
  ],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-cube
        [depth]="3"
        [position]="{ top: -0.5, left: -1 }"
        [size]="{ width: 7, height: 6 }"
      >
        <div isometricCubeSide="front-left" style="background: #e3e3e3"></div>
        <div isometricCubeSide="front-right" style="background: #c4c4c4"></div>
      </div>
      <div
        isometric-roof
        direction="front-left"
        [depth]="3"
        [position]="{ top: -0.5, left: -1, elevation: 5.9 }"
        [size]="{ width: 7, height: 6 }"
      >
        <div isometricRoofSide="front-left" style="background: #f4b860">
          front-left
        </div>
        <div isometricRoofSide="front-right" style="background: #c4c4c4"></div>
      </div>
    </div>
  `,
})
export class Roof {}
