import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";
import { useState } from "react";

export function Lift() {
  const [elevation, setElevation] = useState(0);

  return (
    <>
      <Isometric style={{ position: "relative", height: "18rem" }}>
        <IsometricPlane
          color="#9ec5fe"
          position={{ top: -3, left: -3, elevation }}
          size={{ width: 6, height: 6 }}
        />
      </Isometric>
      <button
        onClick={() => setElevation((current) => current + 1)}
        type="button"
      >
        Raise
      </button>
      <button onClick={() => setElevation(0)} type="button">
        Reset
      </button>
    </>
  );
}
