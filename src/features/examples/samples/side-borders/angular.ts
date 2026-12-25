import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricPyramid,
  IsometricPyramidSide,
} from "isometric-angular/isometric-pyramid";

@Component({
  selector: "app-side-borders",
  imports: [Isometric, IsometricPyramid, IsometricPyramidSide],
  styles: `
    .side {
      background: #ffffff;
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-pyramid
        [border]="{ size: 2, color: '#f4b860' }"
        [depth]="6"
        [position]="{ top: -2, left: -2 }"
        [size]="7"
      >
        <div class="side" isometricPyramidSide="front-left"></div>
        <div
          class="side"
          isometricPyramidSide="front-right"
          [border]="{ size: 4, style: 'dashed', color: '#6a9be8' }"
        ></div>
      </div>
    </div>
  `,
})
export class SideBorders {}
