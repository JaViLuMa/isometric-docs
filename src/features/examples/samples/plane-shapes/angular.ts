import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";
import type { Edge } from "isometric-angular";

@Component({
  selector: "app-plane-shapes",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-plane
        color="#f4b860"
        [edge]="edge"
        [position]="{ top: 2.5, left: -6.5 }"
        [size]="4"
      ></div>
      <div
        isometric-plane
        color="#f4b860"
        shape="circle"
        [edge]="edge"
        [position]="{ top: -2, left: -2 }"
        [size]="4"
      ></div>
      <div
        isometric-plane
        color="#f4b860"
        shape="rounded"
        [edge]="edge"
        [position]="{ top: -6.5, left: 2.5 }"
        [size]="4"
      ></div>
    </div>
  `,
})
export class PlaneShapes {
  protected readonly edge: Edge = { depth: 8, color: "#c9893a" };
}
