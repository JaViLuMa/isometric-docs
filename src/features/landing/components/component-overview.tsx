import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import { Isometric } from "isometric-react/isometric";
import { IsometricBall } from "isometric-react/isometric-ball";
import { IsometricCylinder } from "isometric-react/isometric-cylinder";
import { IsometricGrid } from "isometric-react/isometric-grid";
import { IsometricPlane } from "isometric-react/isometric-plane";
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
