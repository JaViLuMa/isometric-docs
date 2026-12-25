import npm2yarn from "@docusaurus/remark-plugin-npm2yarn";
import { themes } from "prism-react-renderer";
import { FRAMEWORKS } from "./src/config/frameworks";
import { createFrameworkHeadTags } from "./src/lib/framework-head-tags";
import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";

const REPOSITORY_URL = "https://github.com/JaViLuMa/isometric";

const config: Config = {
  title: "Isometric",
  tagline: "Isometric scenes with CSS 3D transforms, for React and Angular",
  favicon: "img/logo.svg",
  url: "https://isometric-docs.vercel.app",
  baseUrl: "/",
  organizationName: "JaViLuMa",
  projectName: "isometric-docs",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  onDuplicateRoutes: "throw",
  future: {
    v4: true,
    faster: true,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  headTags: createFrameworkHeadTags(),
  clientModules: ["./src/lib/framework-route-sync.ts"],
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/JaViLuMa/isometric-docs/tree/master/",
          remarkPlugins: [[npm2yarn, { sync: true }]],
        },
        blog: false,
        theme: {
          customCss: "./src/styles/global.css",
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Isometric",
      logo: {
        alt: "",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Docs",
        },
        {
          type: "custom-frameworkPicker",
          position: "right",
        },
        {
          href: REPOSITORY_URL,
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Introduction",
              to: "/docs/getting-started/introduction",
            },
            {
              label: "Installation",
              to: "/docs/getting-started/installation",
            },
            {
              label: "Quick start",
              to: "/docs/getting-started/quick-start",
            },
          ],
        },
        {
          title: "npm",
          items: FRAMEWORKS.map(({ packageName }) => ({
            label: packageName,
            href: `https://www.npmjs.com/package/${packageName}`,
          })),
        },
        {
          title: "Project",
          items: [
            { label: "GitHub", href: REPOSITORY_URL },
            { label: "Issues", href: `${REPOSITORY_URL}/issues` },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} JaViLuMa`,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.oneDark,
      additionalLanguages: ["bash"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
