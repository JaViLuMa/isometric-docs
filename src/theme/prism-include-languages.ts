import { registerAngularTemplates } from "@site/src/lib/prism-angular-templates";
import prismIncludeLanguages from "@theme-original/prism-include-languages";
import type * as PrismNamespace from "prismjs";

export default function prismIncludeDocsLanguages(
  prism: typeof PrismNamespace,
) {
  prismIncludeLanguages(prism);
  registerAngularTemplates(prism);
}
