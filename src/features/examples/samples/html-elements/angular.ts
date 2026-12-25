import { Component, signal } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-lamp-switch",
  imports: [Isometric, IsometricPlane],
  template: `
    <section
      aria-label="Controls"
      isometric-root
      style="position: relative; height: 16rem"
    >
      <button
        isometric-plane
        shape="rounded"
        type="button"
        [attr.aria-pressed]="isOn()"
        [color]="isOn() ? '#f4b860' : '#d9d9d9'"
        [edge]="{ depth: 8, color: isOn() ? '#c9893a' : '#b3b3b3' }"
        [position]="{ top: -4, left: -4 }"
        [size]="8"
        (click)="isOn.set(!isOn())"
      >
        Lamp
      </button>
    </section>
  `,
})
export class LampSwitch {
  protected readonly isOn = signal(false);
}
