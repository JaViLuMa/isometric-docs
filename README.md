# isometric-docs

The documentation site for [isometric](https://github.com/JaViLuMa/isometric), built with [Docusaurus](https://docusaurus.io/). It covers `isometric-react` and `isometric-angular`.

## Development

You need Node 20 or newer and pnpm.

```sh
pnpm install
pnpm start
```

| Command | What it does |
| --- | --- |
| `pnpm start` | Starts the development server |
| `pnpm build` | Builds the site into `build` and fails on broken links |
| `pnpm serve` | Serves the built site |
| `pnpm lint` | Checks formatting and lint rules with Biome |
| `pnpm format` | Fixes what Biome can fix |
| `pnpm typecheck` | Checks the site and React examples with `tsc`, and the Angular examples with `ngc` |

## Structure

```
docs/                  the pages
src/
  components/          components shared by features
  config/              the list of frameworks
  features/
    examples/          example previews and their code
    framework-picker/  the picker in the navigation bar
    landing/           the homepage
  hooks/
  lib/                 framework state, code highlighting
  pages/               routes outside the docs
  styles/              global styles
  theme/               Docusaurus theme overrides
  utils/
```

`features` don't import from each other. `pages` and `theme` put them together.

## One page for every framework

Each topic has one page, and the picker switches the parts that differ. The picker's choice can be linked to with `?framework=angular`.

Wrap text or code that only applies to one framework:

```mdx
<Framework id="angular">

The selector is the `isometric-plane` attribute.

</Framework>
```

Keep headings outside of `Framework`, or they'll show up in the table of contents for everyone.

## Examples

An example is a folder in `src/features/examples/samples` with a file per framework and an `index.ts` that lists them. Use it on a page like this:

```mdx
import { wallsSample } from "@site/src/features/examples/samples/walls";

<Example sample={wallsSample} />
```

The preview always runs the React file, since the packages share their CSS. `pnpm typecheck` compiles the Angular files with strict templates.
