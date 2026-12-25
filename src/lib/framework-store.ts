import {
  DEFAULT_FRAMEWORK,
  FRAMEWORK_STORAGE_KEY,
  isFrameworkId,
} from "@site/src/config/frameworks";
import type { FrameworkId } from "@site/src/config/frameworks";

const listeners = new Set<() => void>();

export function getFramework(): FrameworkId {
  const { framework } = document.documentElement.dataset;

  return isFrameworkId(framework) ? framework : DEFAULT_FRAMEWORK;
}

export function setFramework(framework: FrameworkId) {
  document.documentElement.dataset.framework = framework;

  try {
    localStorage.setItem(FRAMEWORK_STORAGE_KEY, framework);
  } catch {
    // The choice still applies to this visit when storage is blocked.
  }

  for (const listener of listeners) {
    listener();
  }
}

export function subscribeToFramework(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
