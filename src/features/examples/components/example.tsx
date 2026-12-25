import { Framework } from "@site/src/components/framework/framework";
import { FRAMEWORKS } from "@site/src/config/frameworks";
import CodeBlock from "@theme/CodeBlock";
import styles from "./example.module.css";
import type { Sample } from "../types/sample.types";

interface ExampleProps {
  sample: Sample;
}

export function Example({ sample }: ExampleProps) {
  const { Preview, files } = sample;

  return (
    <div className={styles.example}>
      <div className={styles.preview}>
        <Preview />
      </div>
      {FRAMEWORKS.map(({ id }) => (
        <Framework id={id} key={id}>
          {files[id].map(({ title, language, code }) => (
            <CodeBlock
              className={styles.code}
              key={title}
              language={language}
              title={title}
            >
              {code}
            </CodeBlock>
          ))}
        </Framework>
      ))}
    </div>
  );
}
