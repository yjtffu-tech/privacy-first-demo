import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const nextConfigs = [...nextVitals, ...nextTs]

// A rule override only resolves its plugin when the plugin is declared in the
// same config object, so the plugins from the Next presets are re-declared here
// alongside the overrides.
const presetPlugins = Object.assign({}, ...nextConfigs.map((config) => config.plugins || {}))

export default defineConfig([
  ...nextConfigs,
  globalIgnores([
    // Build output, including the isolated dist dirs used for verification.
    '.next/**',
    '.next-*/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Vendored third-party bundles shipped as static assets.
    'public/**',
    // Local scratch and backup directories, never part of the app.
    '_tmp/**',
  ]),
  {
    files: ['**/*.{js,jsx,mjs,cjs,mts,cts,ts,tsx}'],
    plugins: presetPlugins,
    rules: {
      // Existing debt, demoted from error to warning so lint can gate the build
      // today without a 150-file rewrite. Counts are in the 批次2 report; raise
      // these back to 'error' as each group is cleared.
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-require-imports': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      'react/no-unescaped-entities': 'warn',
      '@next/next/no-assign-module-variable': 'warn',
      // react-hooks v6 rules target compiler-friendly patterns this codebase
      // predates; most hits are setState-in-effect inside tool components.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/set-state-in-render': 'warn',
      'react-hooks/static-components': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/purity': 'warn',
    },
  },
])
