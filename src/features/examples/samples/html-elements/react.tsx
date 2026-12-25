import { Isometric } from "isometric-react/isometric";
import { IsometricPlane } from "isometric-react/isometric-plane";
import { useState } from "react";

export function LampSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <Isometric
      aria-label="Controls"
      as="section"
      style={{ position: "relative", height: "16rem" }}
    >
      <IsometricPlane
        aria-pressed={isOn}
        as="button"
        color={isOn ? "#f4b860" : "#d9d9d9"}
        edge={{ depth: 8, color: isOn ? "#c9893a" : "#b3b3b3" }}
        onClick={() => setIsOn((current) => !current)}
        position={{ top: -4, left: -4 }}
        shape="rounded"
        size={{ width: 8, height: 8 }}
        type="button"
      >
        Lamp
      </IsometricPlane>
    </Isometric>
  );
}
