import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-floating",
  imports: [Isometric, IsometricPlane],
  styles: `
    @media (prefers-reduced-motion: no-preference) {
      .floating {
        animation: float 1.5s ease-in-out infinite alternate;
      }
    }

    @keyframes float {
      from {
        translate: 0 0 1rem;
      }

      to {
        translate: 0 0 4rem;
      }
    }
  `,
  template: `
    <div isometric-root style="position: relative; height: 18rem">
      <div
        isometric-plane
        color="#d9d9d9"
        [position]="{ top: -5, left: -5 }"
        [size]="10"
      >
        <div
          class="floating"
          isometric-plane
          color="#f4b860"
          [position]="{ top: 3, left: 3, elevation: 8 }"
          [shadowAnimation]="{
            from: 1,
            to: 4,
            spacingX: 0,
            spacingY: 0,
            duration: 1.5,
            options: 'infinite alternate',
          }"
          [size]="4"
        ></div>
      </div>
    </div>
  `,
})
export class Floating {}
