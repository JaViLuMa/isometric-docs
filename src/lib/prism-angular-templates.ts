import type * as PrismNamespace from "prismjs";

const TEMPLATE_PATTERN = /(\btemplate:\s*)`[^`]*`/;
const STYLES_PATTERN = /(\bstyles:\s*)`[^`]*`/;
const DELIMITER_PATTERN = /^`|`$/;

export function registerAngularTemplates(prism: typeof PrismNamespace) {
  prism.languages.insertBefore("typescript", "template-string", {
    "angular-template": {
      pattern: TEMPLATE_PATTERN,
      lookbehind: true,
      greedy: true,
      inside: {
        "template-punctuation": DELIMITER_PATTERN,
        rest: prism.languages.markup,
      },
    },
    "angular-styles": {
      pattern: STYLES_PATTERN,
      lookbehind: true,
      greedy: true,
      inside: {
        "template-punctuation": DELIMITER_PATTERN,
        rest: prism.languages.css,
      },
    },
  });
}
