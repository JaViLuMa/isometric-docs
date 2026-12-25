import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";

@Component({
  selector: "app-cube",
  imports: [Isometric, IsometricCube, IsometricCubeSide],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div isometric-cube [depth]="5" [size]="{ width: 5, height: 5 }">
        <div isometricCubeSide="top" style="background: #f4b860">top</div>
        <div isometricCubeSide="front-left" style="background: #c9893a">
          front-left
        </div>
        <div isometricCubeSide="front-right" style="background: #a8702b">
          front-right
        </div>
      </div>
    </div>
  `,
})
export class Cube {}
