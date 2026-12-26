import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricRoof,
  IsometricRoofSide,
} from "isometric-angular/isometric-roof";

@Component({
  selector: "app-tent",
  imports: [Isometric, IsometricRoof, IsometricRoofSide],
  template: `
    <div isometric-root style="position: relative; height: 15rem">
      <div
        isometric-roof
        [depth]="4.5"
        [position]="{ top: -2, left: -2.5 }"
        [size]="{ width: 7, height: 6 }"
      >
        <div isometricRoofSide="bottom" style="background: #c4c4c4"></div>
        <div isometricRoofSide="back-left" style="background: #d08f64"></div>
        <div isometricRoofSide="back-right" style="background: #bd7d53"></div>
        <div isometricRoofSide="front-left" style="background: #ffc9a3"></div>
      </div>
    </div>
  `,
})
export class Tent {}
