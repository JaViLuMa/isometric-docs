import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricBall } from "isometric-angular/isometric-ball";
import { IsometricCylinder } from "isometric-angular/isometric-cylinder";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-cylinder",
  imports: [Isometric, IsometricBall, IsometricCylinder, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -5, left: -5 }"
        [size]="10"
      >
        <div
          isometric-cylinder
          color="#f4b860"
          [depth]="3"
          [position]="{ top: 5.5, left: 2.5 }"
          [size]="4"
        >
          <div
            isometric-ball
            color="#ffc9a3"
            [position]="{ top: 1, left: 1 }"
            [size]="2"
          ></div>
        </div>
        <div
          isometric-cylinder
          color="#9ec5fe"
          [depth]="2"
          [position]="{ top: 0.5, left: 5.5, elevation: 6 }"
          [shadow]="{ distance: 3, spacingX: 0, spacingY: 0 }"
          [size]="3"
        ></div>
      </div>
    </div>
  `,
})
export class Cylinder {}
