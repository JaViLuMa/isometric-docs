import { useHistory } from "@docusaurus/router";
import {
  FRAMEWORK_QUERY_KEY,
  FRAMEWORKS,
  isFrameworkId,
} from "@site/src/config/frameworks";
import { useFramework } from "@site/src/hooks/use-framework";
import { setFramework } from "@site/src/lib/framework-store";
import { keepReadingPosition } from "@site/src/utils/keep-reading-position";
import styles from "./framework-picker.module.css";
import type { ChangeEvent } from "react";

const options = FRAMEWORKS.map(({ id, label }) => (
  <option key={id} value={id}>
    {label}
  </option>
));

const labels = FRAMEWORKS.map(({ id, label }) => (
  <span data-framework-content={id} key={id}>
    {label}
  </span>
));

export function FrameworkPicker() {
  const history = useHistory();
  const framework = useFramework();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;

    if (!isFrameworkId(value)) {
      return;
    }

    keepReadingPosition(() => setFramework(value));

    const search = new URLSearchParams(history.location.search);
    search.set(FRAMEWORK_QUERY_KEY, value);
    history.replace({ ...history.location, search: search.toString() });
  };

  return (
    <div className={styles.picker}>
      <select
        aria-label="Framework"
        className={styles.select}
        name="framework"
        onChange={handleChange}
        value={framework}
      >
        {options}
      </select>
      <span aria-hidden="true" className={styles.label}>
        {labels}
      </span>
    </div>
  );
}
