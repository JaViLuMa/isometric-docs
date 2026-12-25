import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function Edges() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPlane
        color="#9ec5fe"
        edge={{ depth: 8, color: "#6a9be8" }}
        position={{ top: -4, left: -4 }}
        size={{ width: 8, height: 8 }}
      />
    </Isometric>
  );
}
