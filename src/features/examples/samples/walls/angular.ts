import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-walls",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 20rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -4, left: -4 }"
        [size]="10"
      >
        <div
          isometric-plane
          color="#9ec5fe"
          orientation="wall-left"
          [size]="{ width: 10, height: 6 }"
        ></div>
        <div
          isometric-plane
          color="#ffc9a3"
          orientation="wall-right"
          [size]="{ width: 10, height: 6 }"
        ></div>
      </div>
    </div>
  `,
})
export class Walls {}
