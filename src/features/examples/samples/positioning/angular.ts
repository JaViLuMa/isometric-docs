import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-positioning",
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
          color="#9ec5fe"
          [position]="{ top: 5 }"
          [size]="5"
        >
          top
        </div>
        <div
          isometric-plane
          color="#ffc9a3"
          [position]="{ left: 5 }"
          [size]="5"
        >
          left
        </div>
        <div
          isometric-plane
          color="#f4b860"
          [position]="{ elevation: 6 }"
          [size]="5"
        >
          elevation
        </div>
      </div>
    </div>
  `,
})
export class Positioning {}
