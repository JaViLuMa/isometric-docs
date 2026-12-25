import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import {
  IsometricPyramid,
  IsometricPyramidSide,
} from "isometric-angular/isometric-pyramid";

@Component({
  selector: "app-pyramid",
  imports: [
    Isometric,
    IsometricCube,
    IsometricCubeSide,
    IsometricPyramid,
    IsometricPyramidSide,
  ],
  styles: `
    .slope {
      display: grid;
      place-items: end center;
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-cube
        [depth]="3"
        [position]="{ top: -1.5, left: -1.5 }"
        [size]="6"
      >
        <div isometricCubeSide="front-left" style="background: #e3e3e3"></div>
        <div isometricCubeSide="front-right" style="background: #c4c4c4"></div>
      </div>
      <div
        isometric-pyramid
        [depth]="4"
        [position]="{ top: -1.5, left: -1.5, elevation: 6 }"
        [size]="6"
      >
        <div
          class="slope"
          isometricPyramidSide="front-left"
          style="background: #f4b860"
        >
          left
        </div>
        <div
          class="slope"
          isometricPyramidSide="front-right"
          style="background: #c9893a"
        >
          right
        </div>
      </div>
    </div>
  `,
})
export class Pyramid {}
