import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";

@Component({
  selector: "app-open-box",
  imports: [Isometric, IsometricCube, IsometricCubeSide],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div isometric-cube [depth]="5" [size]="{ width: 5, height: 5 }">
        <div isometricCubeSide="bottom" style="background: #d9d9d9">bottom</div>
        <div isometricCubeSide="back-left" style="background: #9ec5fe">
          back-left
        </div>
        <div isometricCubeSide="back-right" style="background: #ffc9a3">
          back-right
        </div>
      </div>
    </div>
  `,
})
export class OpenBox {}
