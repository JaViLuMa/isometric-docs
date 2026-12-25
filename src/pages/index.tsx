import { Example } from "@site/src/features/examples/components/example";
import { quickStartSample } from "@site/src/features/examples/samples/quick-start";
import { ComponentOverview } from "@site/src/features/landing/components/component-overview";
import { Hero } from "@site/src/features/landing/components/hero";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

export default function Home() {
  return (
    <Layout description="Components for building isometric scenes in React and Angular with CSS 3D transforms.">
      <Hero />
      <main className={styles.main}>
        <section>
          <Heading as="h2">Eight shapes to build with</Heading>
          <ComponentOverview />
        </section>
        <section className={styles.code}>
          <Heading as="h2">What a scene looks like in code</Heading>
          <p>
            A floor with a cube on it. Choose React or Angular in the bar at the
            top to see it in your framework.
          </p>
          <Example sample={quickStartSample} />
        </section>
      </main>
    </Layout>
  );
}
