import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

const edge = { depth: 8, color: "#c9893a" };
const size = { width: 4, height: 4 };

export function PlaneShapes() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPlane
        color="#f4b860"
        edge={edge}
        position={{ top: 2.5, left: -6.5 }}
        size={size}
      />
      <IsometricPlane
        color="#f4b860"
        edge={edge}
        position={{ top: -2, left: -2 }}
        shape="circle"
        size={size}
      />
      <IsometricPlane
        color="#f4b860"
        edge={edge}
        position={{ top: -6.5, left: 2.5 }}
        shape="rounded"
        size={size}
      />
    </Isometric>
  );
}
