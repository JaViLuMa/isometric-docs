import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-shadow-animation",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 16rem">
      <div
        isometric-plane
        color="#9ec5fe"
        [position]="{ top: -4, left: -4 }"
        [shadowAnimation]="{
          from: 1,
          to: 4,
          spacingX: 0.25,
          spacingY: 0.25,
          duration: 1.5,
          options: 'infinite alternate',
        }"
        [size]="6"
      ></div>
    </div>
  `,
})
export class ShadowAnimation {}
