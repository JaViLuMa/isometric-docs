import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: "category",
      label: "Getting started",
      collapsed: false,
      items: [
        "getting-started/introduction",
        "getting-started/installation",
        "getting-started/quick-start",
      ],
    },
    {
      type: "category",
      label: "Components",
      collapsed: false,
      items: [
        "components/isometric",
        "components/isometric-plane",
        "components/isometric-polygon",
        "components/isometric-cube",
        "components/isometric-grid",
        "components/isometric-ball",
        "components/isometric-cylinder",
        "components/isometric-pyramid",
        "components/isometric-ramp",
        "components/isometric-roof",
        "components/isometric-prism",
      ],
    },
    {
      type: "category",
      label: "Guides",
      collapsed: false,
      items: [
        "guides/values-and-units",
        "guides/positioning",
        "guides/walls",
        "guides/plane-shapes",
        "guides/borders-and-edges",
        "guides/shadows",
        "guides/shadow-animations",
        "guides/rotation",
        "guides/reduced-motion",
        "guides/html-elements",
        "guides/theming",
      ],
    },
    {
      type: "category",
      label: "Reference",
      collapsed: false,
      items: ["api/css-variables", "api/types"],
    },
  ],
};

export default sidebars;
