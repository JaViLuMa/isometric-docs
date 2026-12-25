import { Isometric } from "isometric-react/isometric";
import { IsometricGrid } from "isometric-react/isometric-grid";

export function Grid() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricGrid
        color="#3f6fc0"
        lineweight="1px"
        position={{ top: -4, left: -5 }}
        size={2}
        sizeMultiplier={{ width: 5, height: 4 }}
      />
    </Isometric>
  );
}
