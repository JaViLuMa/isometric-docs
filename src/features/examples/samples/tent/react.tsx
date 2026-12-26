import { Isometric } from "isometric-react/isometric";
import { IsometricRoof } from "isometric-react/isometric-roof";

export function Tent() {
  return (
    <Isometric style={{ position: "relative", height: "15rem" }}>
      <IsometricRoof
        depth={4.5}
        position={{ top: -2, left: -2.5 }}
        size={{ width: 7, height: 6 }}
      >
        <IsometricRoof.Side side="bottom" style={{ background: "#c4c4c4" }} />
        <IsometricRoof.Side
          side="back-left"
          style={{ background: "#d08f64" }}
        />
        <IsometricRoof.Side
          side="back-right"
          style={{ background: "#bd7d53" }}
        />
        <IsometricRoof.Side
          side="front-left"
          style={{ background: "#ffc9a3" }}
        />
      </IsometricRoof>
    </Isometric>
  );
}
