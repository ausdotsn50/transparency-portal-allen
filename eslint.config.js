import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

// Symbols that stand in for punctuation or an icon. A lone "—" is data: "no such line". See AGENTS.md.
const symbols = '/[·•→←↗✓✨]|\\S\\s*—|—\\s*\\S/'
const noSymbols = ['JSXText[value=', 'Literal[value=', 'TemplateElement[value.raw='].map((node) => ({
  selector: `${node}${symbols}]`,
  message: 'Use normal punctuation, "|" (<Sep />) between short facts, or a lucide icon. See "Symbols in text" in AGENTS.md.',
}))

export default defineConfig([
  globalIgnores(['dist', '.wrangler']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ['src/**/*.{ts,tsx}', 'scripts/{setup,check}.ts', '*.config.ts'],
    rules: { 'no-restricted-syntax': ['error', ...noSymbols] },
  },
])
