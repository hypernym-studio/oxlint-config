import { defineConfig, type BundlerConfig } from '@hypernym/bundler'
import pkg from './package.json' with { type: 'json' }

const config: BundlerConfig = defineConfig({
  externals: [...Object.keys(pkg.devDependencies)],
  entries: [
    { input: './src/index.js' },
    {
      dts: './src/types.ts',
      output: './dist/index.d.ts',
    },
  ],
})

export { config as default }
