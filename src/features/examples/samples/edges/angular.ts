import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-edges",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-plane
        color="#9ec5fe"
        [edge]="{ depth: 8, color: '#6a9be8' }"
        [position]="{ top: -4, left: -4 }"
        [size]="8"
      ></div>
    </div>
  `,
})
export class Edges {}
