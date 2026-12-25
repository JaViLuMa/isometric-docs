import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import {
  IsometricRamp,
  IsometricRampSide,
} from "isometric-angular/isometric-ramp";

@Component({
  selector: "app-ramp",
  imports: [
    Isometric,
    IsometricCube,
    IsometricCubeSide,
    IsometricRamp,
    IsometricRampSide,
  ],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-cube
        [depth]="3"
        [position]="{ top: -4, left: -2 }"
        [size]="{ width: 5, height: 4 }"
      >
        <div isometricCubeSide="top" style="background: #e3e3e3"></div>
        <div isometricCubeSide="front-right" style="background: #c4c4c4"></div>
      </div>
      <div
        isometric-ramp
        direction="front-left"
        [depth]="3"
        [position]="{ top: 0, left: -2 }"
        [size]="5"
      >
        <div isometricRampSide="front-left" style="background: #f4b860">
          front-left
        </div>
        <div isometricRampSide="front-right" style="background: #a8702b"></div>
      </div>
    </div>
  `,
})
export class Ramp {}
