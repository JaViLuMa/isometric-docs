import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";

@Component({
  selector: "app-rotation",
  imports: [Isometric, IsometricCube, IsometricCubeSide],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-cube
        [depth]="4"
        [rotation]="{ from: 0, to: 360, duration: 8 }"
        [size]="4"
      >
        <div isometricCubeSide="top" style="background: #f4b860">top</div>
        <div isometricCubeSide="front-left" style="background: #c9893a">
          front-left
        </div>
        <div isometricCubeSide="front-right" style="background: #a8702b">
          front-right
        </div>
        <div isometricCubeSide="back-left" style="background: #a8702b">
          back-left
        </div>
        <div isometricCubeSide="back-right" style="background: #c9893a">
          back-right
        </div>
      </div>
    </div>
  `,
})
export class Rotation {}
