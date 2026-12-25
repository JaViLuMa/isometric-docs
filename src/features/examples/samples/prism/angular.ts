import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricPrism,
  IsometricPrismSide,
} from "isometric-angular/isometric-prism";

@Component({
  selector: "app-prism",
  imports: [Isometric, IsometricPrism, IsometricPrismSide],
  styles: `
    .wall {
      display: grid;
      place-items: center;
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-prism
        [depth]="4"
        [position]="{ top: -1, left: -1 }"
        [sides]="6"
        [size]="6"
      >
        <div class="wall" [isometricPrismSide]="1" style="background: #ededed">1</div>
        <div class="wall" [isometricPrismSide]="2" style="background: #d9d9d9">2</div>
        <div class="wall" [isometricPrismSide]="3" style="background: #c4c4c4">3</div>
      </div>
      <div
        isometric-prism
        [depth]="6"
        [position]="{ top: -1, left: -1, elevation: 8 }"
        [sides]="6"
        [size]="6"
        [topSize]="0"
      >
        <div [isometricPrismSide]="1" style="background: #9ec5fe"></div>
        <div [isometricPrismSide]="2" style="background: #6a9be8"></div>
        <div [isometricPrismSide]="3" style="background: #3f6fc0"></div>
      </div>
    </div>
  `,
})
export class Prism {}
