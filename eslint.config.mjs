import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended'
import eslintPluginReact from 'eslint-plugin-react'
import eslintPluginReactHooks from 'eslint-plugin-react-hooks'
import eslintPluginReactRefresh from 'eslint-plugin-react-refresh'

// The Sixteen Rule (docs/DESIGN.md): font sizes come from the type scale, never pixels
const pixelFontSizes = ['Literal[value', 'TemplateElement[value.raw'].map((node) => ({
  selector: `${node}=/\\btext-\\[[\\d.]+px\\]/]`,
  message: 'Use a type scale class (text-2xs…text-3xl) instead of a pixel font size.'
}))

export default defineConfig(
  { ignores: ['**/node_modules', 'dist', 'storybook-static', '.claude/**', '.agents/**'] },
  tseslint.configs.recommended,
  eslintPluginReact.configs.flat.recommended,
  eslintPluginReact.configs.flat['jsx-runtime'],
  { settings: { react: { version: 'detect' } } },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': eslintPluginReactHooks,
      'react-refresh': eslintPluginReactRefresh
    },
    rules: {
      ...eslintPluginReactHooks.configs.recommended.rules,
      ...eslintPluginReactRefresh.configs.vite.rules,
      '@typescript-eslint/explicit-function-return-type': [
        'error',
        { allowExpressions: true, allowTypedFunctionExpressions: true }
      ],
      'no-restricted-syntax': ['warn', ...pixelFontSizes]
    }
  },
  {
    // Kit sections export `meta` for the catalogue; primitives export their cva variants and field hook
    files: ['kit/sections/*.tsx', 'src/primitives/*.tsx'],
    rules: {
      'react-refresh/only-export-components': [
        'error',
        {
          allowConstantExport: true,
          allowExportNames: [
            'meta',
            'badgeVariants',
            'buttonVariants',
            'linkVariants',
            'tabsListVariants',
            'toggleVariants',
            'useFieldControl'
          ]
        }
      ]
    }
  },
  eslintPluginPrettier
)
