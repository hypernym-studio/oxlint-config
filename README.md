<h1 align="center">@hypernym/oxlint-config</h1>

<p align="center">Hypernym's internal config for OXLint.</p>

<p align="center">
  <a href="https://github.com/hypernym-studio/oxlint-config">Repository</a>
  <span>✦</span>
  <a href="https://www.npmjs.com/package/@hypernym/oxlint-config">Package</a>
  <span>✦</span>
  <a href="https://github.com/hypernym-studio/oxlint-config/releases">Releases</a>
  <span>✦</span>
  <a href="https://github.com/hypernym-studio/oxlint-config/discussions">Discussions</a>
</p>

<br>

<pre align="center">pnpm add -D @hypernym/oxlint-config</pre>

<br>

## Usage

Add `lint` commands for manual linting (optional):

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

Run command:

```sh
pnpm lint
```

## Default Config

Includes `recommended` rules for `JavaScript` and `TypeScript` out of the box.

```ts
// oxlint.config.ts

import { defineConfig, defaultConfig } from '@hypernym/oxlint-config'

export default defineConfig(defaultConfig)
```

## Custom Setup

```ts
// oxlint.config.ts

import {
  defineConfig,
  defaultConfig,
  overrides,
  ignorePatterns,
} from '@hypernym/oxlint-config'

export default defineConfig({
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
```

## License

Developed in 🇭🇷 Croatia, © Hypernym Studio.

Released under the [MIT](LICENSE.txt) license.
