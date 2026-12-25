import { Isometric } from "isometric-react/isometric";
import { IsometricPrism } from "isometric-react/isometric-prism";

const wallStyle = { display: "grid", placeItems: "center" };

export function Prism() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPrism
        depth={4}
        position={{ top: -1, left: -1 }}
        sides={6}
        size={6}
      >
        <IsometricPrism.Side
          side={1}
          style={{ ...wallStyle, background: "#ededed" }}
        >
          1
        </IsometricPrism.Side>
        <IsometricPrism.Side
          side={2}
          style={{ ...wallStyle, background: "#d9d9d9" }}
        >
          2
        </IsometricPrism.Side>
        <IsometricPrism.Side
          side={3}
          style={{ ...wallStyle, background: "#c4c4c4" }}
        >
          3
        </IsometricPrism.Side>
      </IsometricPrism>
      <IsometricPrism
        depth={6}
        position={{ top: -1, left: -1, elevation: 8 }}
        sides={6}
        size={6}
        topSize={0}
      >
        <IsometricPrism.Side side={1} style={{ background: "#9ec5fe" }} />
        <IsometricPrism.Side side={2} style={{ background: "#6a9be8" }} />
        <IsometricPrism.Side side={3} style={{ background: "#3f6fc0" }} />
      </IsometricPrism>
    </Isometric>
  );
}
