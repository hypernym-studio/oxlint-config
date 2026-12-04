<h1 align="center">@hypernym/oxlint-config</h1>

<p align="center">Hypernym's internal config for Oxlint.</p>

<p align="center">
  <a href="https://github.com/hypernym-studio/oxlint-config">Repository</a>
  <span>|</span>
  <a href="https://www.npmjs.com/package/@hypernym/oxlint-config">Package</a>
  <span>|</span>
  <a href="https://github.com/hypernym-studio/oxlint-config/releases">Releases</a>
  <span>|</span>
  <a href="https://github.com/hypernym-studio/oxlint-config/discussions">Discussions</a>
</p>

<br>

<pre align="center">pnpm add -D @hypernym/oxlint-config</pre>

<br>

## Usage

Add `lint` commands for manual linting (optional):

```ts
// package.json

{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

## Default Config

Includes `recommended` rules for `JavaScript` and `TypeScript` out of the box.

```ts
// oxlint.config.ts

export { default } from '@hypernym/oxlint-config'
```

## Custom Setup

```ts
// oxlint.config.ts

import {
  defineConfig,
  defaultConfig,
  overrides,
  ignorePatterns,
  type OxlintConfig,
} from '@hypernym/oxlint-config'

const config: OxlintConfig = defineConfig({
  ...defaultConfig,
  categories: {
    correctness: 'warn',
  },
  overrides: [
    ...overrides,
    {
      files: [],
      rules: {},
    },
  ],
  ignorePatterns: [
    ...ignorePatterns,
    '**/dir/',
    '**/file.ts',
    // ...
  ],
  // ...
})

export { config as default }
```

## License

Developed in 🇭🇷 Croatia.

Copyright © Ivo Dolenc.

Licensed under the [MIT](LICENSE.txt) License.
