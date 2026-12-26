import Link from "@docusaurus/Link";
import { Framework } from "@site/src/components/framework/framework";
import { FRAMEWORKS } from "@site/src/config/frameworks";
import CodeBlock from "@theme/CodeBlock";
import Heading from "@theme/Heading";
import styles from "./hero.module.css";
import { Room } from "./room";

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.content}>
        <Heading as="h1" className={styles.title}>
          Build isometric scenes out of HTML
        </Heading>
        <p className={styles.description}>
          Planes, polygons, cubes, grids, balls, cylinders, pyramids, ramps,
          roofs and prisms for React and Angular, drawn with CSS 3D transforms.
          Every surface is a real element, like the light switch in this room.
        </p>
        {FRAMEWORKS.map(({ id, packageName }) => (
          <Framework id={id} key={id}>
            <CodeBlock className={styles.install} language="bash">
              {`npm install ${packageName}`}
            </CodeBlock>
          </Framework>
        ))}
        <Link
          className="button button--primary button--lg"
          to="/docs/getting-started/quick-start"
        >
          Build your first scene
        </Link>
      </div>
      <Room />
    </header>
  );
}
