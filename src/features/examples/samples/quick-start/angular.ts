import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-scene",
  imports: [Isometric, IsometricCube, IsometricCubeSide, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 20rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -5, left: -5 }"
        [size]="{ width: 10, height: 10 }"
      >
        <div
          isometric-cube
          [depth]="4"
          [position]="{ top: 3, left: 3 }"
          [size]="{ width: 4, height: 4 }"
        >
          <div isometricCubeSide="top" style="background: #f4b860">top</div>
          <div isometricCubeSide="front-left" style="background: #c9893a">
            left
          </div>
          <div isometricCubeSide="front-right" style="background: #a8702b">
            right
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Scene {}
