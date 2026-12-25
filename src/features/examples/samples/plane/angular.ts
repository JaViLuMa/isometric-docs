import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-plane",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-plane
        color="#9ec5fe"
        [position]="{ top: -4, left: -4 }"
        [size]="{ width: 8, height: 8 }"
      >
        Any content
      </div>
    </div>
  `,
})
export class Plane {}
