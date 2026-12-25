import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricBall } from "isometric-angular/isometric-ball";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-ball",
  imports: [Isometric, IsometricBall, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -5, left: -5 }"
        [size]="10"
      >
        <div
          isometric-ball
          color="#f4b860"
          [position]="{ top: 5, left: 1 }"
          [shadow]="{ distance: 0, spacingX: 0, spacingY: 0 }"
          [size]="4"
        ></div>
        <div
          isometric-ball
          color="#9ec5fe"
          [position]="{ top: 1, left: 6, elevation: 6 }"
          [shadow]="{ distance: 3, spacingX: 0, spacingY: 0 }"
          [size]="3"
        ></div>
      </div>
    </div>
  `,
})
export class Ball {}
