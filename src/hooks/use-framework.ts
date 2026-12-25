import { DEFAULT_FRAMEWORK } from "@site/src/config/frameworks";
import {
  getFramework,
  subscribeToFramework,
} from "@site/src/lib/framework-store";
import { useSyncExternalStore } from "react";

const getServerFramework = () => DEFAULT_FRAMEWORK;

export function useFramework() {
  return useSyncExternalStore(
    subscribeToFramework,
    getFramework,
    getServerFramework,
  );
}
