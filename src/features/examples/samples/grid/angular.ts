import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricGrid } from "isometric-angular/isometric-grid";

@Component({
  selector: "app-grid",
  imports: [Isometric, IsometricGrid],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-grid
        color="#3f6fc0"
        lineweight="1px"
        [position]="{ top: -4, left: -5 }"
        [size]="2"
        [sizeMultiplier]="{ width: 5, height: 4 }"
      ></div>
    </div>
  `,
})
export class Grid {}
