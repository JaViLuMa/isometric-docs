import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-shadows",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -5, left: -5 }"
        [size]="10"
      >
        <div
          isometric-plane
          color="#f4b860"
          [position]="{ top: 3, left: 3, elevation: 6 }"
          [shadow]="{ distance: 3, spacingX: 0.25, spacingY: 0.25 }"
          [size]="4"
        ></div>
      </div>
    </div>
  `,
})
export class Shadows {}
