import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-themed-scene",
  imports: [Isometric, IsometricCube, IsometricCubeSide, IsometricPlane],
  styles: `
    .blueprint .isometric-cube {
      --isometric-border-size-cube: 2px;
      --isometric-border-style-cube: dashed;
      --isometric-border-color-cube: #6a9be8;
    }

    .blueprint .tile:hover {
      background: #f4b860;
    }
  `,
  template: `
    <div
      class="blueprint"
      isometric-root
      style="position: relative; height: 18rem"
    >
      <div
        class="tile"
        isometric-plane
        color="#9ec5fe"
        [position]="{ top: 1, left: -6 }"
        [size]="5"
      >
        Hover me
      </div>
      <div
        isometric-cube
        [depth]="5"
        [position]="{ top: -4, left: 1 }"
        [size]="5"
      >
        <div isometricCubeSide="top">top</div>
        <div isometricCubeSide="front-left">front-left</div>
        <div isometricCubeSide="front-right">front-right</div>
      </div>
    </div>
  `,
})
export class ThemedScene {}
