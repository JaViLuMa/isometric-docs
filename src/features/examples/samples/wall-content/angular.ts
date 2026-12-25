import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-wall-content",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#ffc9a3"
        orientation="wall-right"
        [position]="{ top: 4, left: -2 }"
        [size]="{ width: 12, height: 7 }"
      >
        <div
          isometric-plane
          color="#ffffff"
          [position]="{ top: 1.5, left: 1.5 }"
          [size]="4"
        >
          on the wall
        </div>
        <div
          isometric-plane
          color="#f4b860"
          [position]="{ top: 1.5, left: 6.5, elevation: 4 }"
          [shadow]="{ distance: 2, spacingX: 0, spacingY: 0 }"
          [size]="4"
        >
          raised
        </div>
      </div>
    </div>
  `,
})
export class WallContent {}
