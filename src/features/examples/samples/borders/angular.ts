import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-borders",
  imports: [Isometric, IsometricCube, IsometricCubeSide, IsometricPlane],
  styles: `
    .side {
      background: #ffffff;
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#9ec5fe"
        [border]="{ size: 4, style: 'dashed', color: '#3f6fc0' }"
        [position]="{ top: 1, left: -6 }"
        [size]="5"
      ></div>
      <div
        isometric-cube
        [border]="{ size: 2, color: '#f4b860' }"
        [depth]="5"
        [position]="{ top: -4, left: 1 }"
        [size]="5"
      >
        <div class="side" isometricCubeSide="top">top</div>
        <div class="side" isometricCubeSide="front-left">front-left</div>
        <div class="side" isometricCubeSide="front-right">front-right</div>
      </div>
    </div>
  `,
})
export class Borders {}
