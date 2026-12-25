import {
  DEFAULT_FRAMEWORK,
  FRAMEWORK_QUERY_KEY,
  FRAMEWORK_STORAGE_KEY,
  FRAMEWORKS,
} from "../config/frameworks";
import type { HtmlTagObject } from "@docusaurus/types";

interface InitialFrameworkOptions {
  frameworks: string[];
  fallback: string;
  queryKey: string;
  storageKey: string;
}

// Serialized into the page, so it can't use anything outside its own body.
function applyInitialFramework({
  frameworks,
  fallback,
  queryKey,
  storageKey,
}: InitialFrameworkOptions) {
  const requested = new URLSearchParams(location.search).get(queryKey);
  let framework = fallback;

  try {
    const saved = localStorage.getItem(storageKey);

    if (saved && frameworks.includes(saved)) {
      framework = saved;
    }

    if (requested && frameworks.includes(requested)) {
      framework = requested;
      localStorage.setItem(storageKey, requested);
    }
  } catch {
    if (requested && frameworks.includes(requested)) {
      framework = requested;
    }
  }

  document.documentElement.setAttribute("data-framework", framework);
}

function hideOtherFrameworks(rootSelector: string, framework: string) {
  return `${rootSelector} [data-framework-content]:not([data-framework-content="${framework}"]){display:none}`;
}

export function createFrameworkHeadTags(): HtmlTagObject[] {
  const options: InitialFrameworkOptions = {
    frameworks: FRAMEWORKS.map(({ id }) => id),
    fallback: DEFAULT_FRAMEWORK,
    queryKey: FRAMEWORK_QUERY_KEY,
    storageKey: FRAMEWORK_STORAGE_KEY,
  };

  return [
    {
      tagName: "script",
      attributes: {},
      innerHTML: `(${applyInitialFramework})(${JSON.stringify(options)})`,
    },
    {
      tagName: "style",
      attributes: {},
      innerHTML: [
        hideOtherFrameworks("html:not([data-framework])", DEFAULT_FRAMEWORK),
        ...FRAMEWORKS.map(({ id }) =>
          hideOtherFrameworks(`html[data-framework="${id}"]`, id),
        ),
      ].join(""),
    },
  ];
}
