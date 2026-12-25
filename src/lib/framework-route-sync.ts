import {
  FRAMEWORK_QUERY_KEY,
  isFrameworkId,
} from "@site/src/config/frameworks";
import { getFramework, setFramework } from "@site/src/lib/framework-store";
import type { ClientModule } from "@docusaurus/types";

const frameworkRouteSync: ClientModule = {
  onRouteUpdate({ location }) {
    const requested = new URLSearchParams(location.search).get(
      FRAMEWORK_QUERY_KEY,
    );

    if (isFrameworkId(requested) && requested !== getFramework()) {
      setFramework(requested);
    }
  },
};

export default frameworkRouteSync;
