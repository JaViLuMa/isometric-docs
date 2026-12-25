import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-plane-radius",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-plane
        color="#9ec5fe"
        shape="rounded"
        [position]="{ top: 0.5, left: -6.5 }"
        [size]="6"
      ></div>
      <div
        isometric-plane
        color="#9ec5fe"
        shape="rounded"
        style="--isometric-plane-radius: 2rem"
        [position]="{ top: -6.5, left: 0.5 }"
        [size]="6"
      ></div>
    </div>
  `,
})
export class PlaneRadius {}
