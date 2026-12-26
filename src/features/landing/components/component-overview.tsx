import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import { Isometric } from "isometric-react/isometric";
import { IsometricBall } from "isometric-react/isometric-ball";
import { IsometricCylinder } from "isometric-react/isometric-cylinder";
import { IsometricGrid } from "isometric-react/isometric-grid";
import { IsometricPlane } from "isometric-react/isometric-plane";
import { IsometricPolygon } from "isometric-react/isometric-polygon";
import { IsometricPrism } from "isometric-react/isometric-prism";
import { IsometricPyramid } from "isometric-react/isometric-pyramid";
import { IsometricRamp } from "isometric-react/isometric-ramp";
import { IsometricRoof } from "isometric-react/isometric-roof";
import { Block } from "./block";
import styles from "./component-overview.module.css";

const components = [
  {
    name: "IsometricPlane",
    path: "/docs/components/isometric-plane",
    description:
      "A floor, a wall, a tile or a disc. Planes can be round, have a border and look thick.",
    scene: (
      <IsometricPlane
        color="#ffc9a3"
        edge={{ depth: 8, color: "#e0a075" }}
        position={{ top: -2.5, left: -2.5 }}
        shape="rounded"
        size={{ width: 5, height: 5 }}
      />
    ),
  },
  {
    name: "IsometricPolygon",
    path: "/docs/components/isometric-polygon",
    description:
      "A flat shape with as many sides as you want. Put hexagons together to make a map.",
    scene: (
      <IsometricPolygon
        color="#9ec5fe"
        edge={{ depth: 8, color: "#6a9be8" }}
        position={{ top: -2.75, left: -2.75 }}
        sides={6}
        size={5.5}
      />
    ),
  },
  {
    name: "IsometricCube",
    path: "/docs/components/isometric-cube",
    description:
      "A box with up to six sides. Fill them with your own content, or leave some out to look inside.",
    scene: (
      <Block depth={3.5} size={{ width: 3.5, height: 3.5 }} tone="amber" />
    ),
  },
  {
    name: "IsometricGrid",
    path: "/docs/components/isometric-grid",
    description:
      "Square cells for a floor, or for lining shapes up while you build.",
    scene: (
      <IsometricGrid
        color="#6a9be8"
        lineweight="1px"
        position={{ top: -3, left: -3 }}
        size={1.5}
        sizeMultiplier={{ width: 4, height: 4 }}
      />
    ),
  },
  {
    name: "IsometricBall",
    path: "/docs/components/isometric-ball",
    description:
      "A ball shaded from one color. Rest it on the floor or let it float above its shadow.",
    scene: (
      <IsometricBall
        color="#9ec5fe"
        position={{ top: -0.5, left: -0.5 }}
        shadow={{ distance: 0, spacingX: 0, spacingY: 0 }}
        size={4}
      />
    ),
  },
  {
    name: "IsometricCylinder",
    path: "/docs/components/isometric-cylinder",
    description:
      "An upright cylinder shaded from one color. Stack other shapes on its top.",
    scene: (
      <IsometricCylinder
        color="#ffc9a3"
        depth={3}
        position={{ top: -0.5, left: -0.5 }}
        size={3.5}
      />
    ),
  },
  {
    name: "IsometricPyramid",
    path: "/docs/components/isometric-pyramid",
    description:
      "A pyramid with up to five sides. Put it on a cube and you have a house.",
    scene: (
      <IsometricPyramid
        depth={4}
        position={{ top: -0.75, left: -0.75 }}
        size={{ width: 4.5, height: 4.5 }}
      >
        <IsometricPyramid.Side
          side="front-left"
          style={{ background: "#f4b860" }}
        />
        <IsometricPyramid.Side
          side="front-right"
          style={{ background: "#c9893a" }}
        />
      </IsometricPyramid>
    ),
  },
  {
    name: "IsometricRamp",
    path: "/docs/components/isometric-ramp",
    description:
      "A ramp that faces the way you choose. Things on its slope tilt with it.",
    scene: (
      <IsometricRamp
        depth={3}
        position={{ top: -1, left: -1 }}
        size={{ width: 4, height: 4.5 }}
      >
        <IsometricRamp.Side
          side="front-left"
          style={{ background: "#9ec5fe" }}
        />
        <IsometricRamp.Side
          side="front-right"
          style={{ background: "#3f6fc0" }}
        />
      </IsometricRamp>
    ),
  },
  {
    name: "IsometricRoof",
    path: "/docs/components/isometric-roof",
    description:
      "A gable roof for a house. Put it on the floor and you have a tent.",
    scene: (
      <IsometricRoof
        depth={3.5}
        position={{ top: -1, left: -1 }}
        size={{ width: 5, height: 4.5 }}
      >
        <IsometricRoof.Side
          side="front-left"
          style={{ background: "#ffc9a3" }}
        />
        <IsometricRoof.Side
          side="front-right"
          style={{ background: "#bd7d53" }}
        />
      </IsometricRoof>
    ),
  },
  {
    name: "IsometricPrism",
    path: "/docs/components/isometric-prism",
    description:
      "A column with as many walls as you want. Narrow its top, or close it to a point.",
    scene: (
      <IsometricPrism
        depth={3.5}
        position={{ top: -0.75, left: -0.75 }}
        sides={6}
        size={4.5}
      >
        <IsometricPrism.Side side={1} style={{ background: "#e0a075" }} />
        <IsometricPrism.Side side={2} style={{ background: "#d08f64" }} />
        <IsometricPrism.Side side={3} style={{ background: "#bd7d53" }} />
        <IsometricPrism.Side side="top" style={{ background: "#ffc9a3" }} />
      </IsometricPrism>
    ),
  },
];

export function ComponentOverview() {
  return (
    <ul className={styles.list}>
      {components.map(({ name, path, description, scene }) => (
        <li key={name}>
          <div aria-hidden="true" className={styles.scene}>
            <Isometric>{scene}</Isometric>
          </div>
          <Heading as="h3" className={styles.name}>
            <Link to={path}>{name}</Link>
          </Heading>
          <p className={styles.description}>{description}</p>
        </li>
      ))}
    </ul>
  );
}
