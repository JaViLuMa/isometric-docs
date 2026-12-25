import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";
import "./floating.css";

export function Floating() {
  return (
    <Isometric style={{ position: "relative", height: "18rem" }}>
      <IsometricPlane
        color="#d9d9d9"
        position={{ top: -5, left: -5 }}
        size={{ width: 10, height: 10 }}
      >
        <IsometricPlane
          className="floating"
          color="#f4b860"
          position={{ top: 3, left: 3, elevation: 8 }}
          shadowAnimation={{
            from: 1,
            to: 4,
            spacingX: 0,
            spacingY: 0,
            duration: 1.5,
            options: "infinite alternate",
          }}
          size={{ width: 4, height: 4 }}
        />
      </IsometricPlane>
    </Isometric>
  );
}
