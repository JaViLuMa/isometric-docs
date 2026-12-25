import { Component, signal } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-lift",
  imports: [Isometric, IsometricPlane],
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#9ec5fe"
        [position]="{ top: -3, left: -3, elevation: elevation() }"
        [size]="6"
      ></div>
    </div>
    <button type="button" (click)="elevation.set(elevation() + 1)">
      Raise
    </button>
    <button type="button" (click)="elevation.set(0)">Reset</button>
  `,
})
export class Lift {
  protected readonly elevation = signal(0);
}
