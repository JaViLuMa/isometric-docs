export const FRAMEWORKS = [
  {
    id: "react",
    label: "React",
    packageName: "isometric-react",
  },
  {
    id: "angular",
    label: "Angular",
    packageName: "isometric-angular",
  },
] as const;

export type FrameworkId = (typeof FRAMEWORKS)[number]["id"];

export const DEFAULT_FRAMEWORK: FrameworkId = "react";
export const FRAMEWORK_QUERY_KEY = "framework";
export const FRAMEWORK_STORAGE_KEY = "isometric-docs:framework:v1";

const FRAMEWORK_IDS = new Set<string>(FRAMEWORKS.map(({ id }) => id));

export function isFrameworkId(value: unknown): value is FrameworkId {
  return typeof value === "string" && FRAMEWORK_IDS.has(value);
}
