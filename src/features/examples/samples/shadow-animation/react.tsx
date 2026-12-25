import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";

export function ShadowAnimation() {
  return (
    <Isometric style={{ position: "relative", height: "16rem" }}>
      <IsometricPlane
        color="#9ec5fe"
        position={{ top: -4, left: -4 }}
        shadowAnimation={{
          from: 1,
          to: 4,
          spacingX: 0.25,
          spacingY: 0.25,
          duration: 1.5,
          options: "infinite alternate",
        }}
        size={{ width: 6, height: 6 }}
      />
    </Isometric>
  );
}
