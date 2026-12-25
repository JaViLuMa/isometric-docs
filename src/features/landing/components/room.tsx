import clsx from "clsx";
import { Isometric } from "isometric-react/isometric";
import { IsometricGrid } from "isometric-react/isometric-grid";
import { IsometricPlane } from "isometric-react/isometric-plane";
import { useState } from "react";
import { Block } from "./block";
import styles from "./room.module.css";

const wallSize = { width: 14, height: 8 };
const floorSize = { width: 14, height: 14 };

const furniture = (
  <>
    <IsometricGrid
      color="#c4c4c4"
      size={2}
      sizeMultiplier={{ width: 7, height: 7 }}
    />
    <IsometricPlane
      color="#f4f4f4"
      position={{ top: 5, left: 5 }}
      shape="circle"
      size={{ width: 7.5, height: 7.5 }}
    />
    <Block
      className={styles.furniture}
      depth={1.75}
      position={{ top: 4.5, left: 0.5 }}
      size={{ width: 3, height: 8 }}
      tone="peach"
    />
    <Block
      className={styles.furniture}
      depth={3.5}
      position={{ top: 0.75, left: 9 }}
      size={{ width: 4, height: 4 }}
      tone="amber"
    />
    <Block
      className={styles.furniture}
      depth={1.75}
      position={{ top: 1.75, left: 10, elevation: 7 }}
      size={{ width: 2, height: 2 }}
      tone="white"
    />
    <Block
      className={styles.furniture}
      depth={5}
      position={{ top: 1.8, left: 1.8 }}
      size={{ width: 0.4, height: 0.4 }}
      tone="white"
    />
  </>
);

const leftWall = (
  <IsometricPlane color="#9ec5fe" orientation="wall-left" size={wallSize}>
    <IsometricPlane
      border={{ size: 6, color: "#ffffff" }}
      color="#dcebff"
      position={{ top: 1.5, left: 2 }}
      shape="rounded"
      size={{ width: 5, height: 4 }}
    />
  </IsometricPlane>
);

export function Room() {
  const [isLit, setIsLit] = useState(true);

  return (
    <div className={clsx(styles.room, !isLit && styles.dark)}>
      <Isometric className={styles.scene}>
        <IsometricPlane
          color="#d9d9d9"
          position={{ top: -2, left: -2 }}
          size={floorSize}
        >
          {leftWall}
          <IsometricPlane
            color="#ffc9a3"
            orientation="wall-right"
            size={wallSize}
          >
            <IsometricPlane
              as="button"
              className={styles.switch}
              color="#ffffff"
              onClick={() => setIsLit((current) => !current)}
              position={{ top: 1.5, left: 3.5 }}
              shape="rounded"
              size={{ width: 5, height: 2 }}
              type="button"
            >
              {isLit ? "Turn off" : "Turn on"}
            </IsometricPlane>
          </IsometricPlane>
          {furniture}
          <Block
            className={styles.furniture}
            depth={1.5}
            position={{ top: 1, left: 1, elevation: 9 }}
            size={{ width: 2, height: 2 }}
            tone={isLit ? "light" : "white"}
          />
        </IsometricPlane>
      </Isometric>
    </div>
  );
}
