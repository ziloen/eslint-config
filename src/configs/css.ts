import css from '@eslint/css'
import cssicorn from 'eslint-cssicorn'
import type { Config } from 'eslint/config'
import { tailwind4 } from 'tailwind-csstree'

export const cssFiles: string[] = ['**/*.css']

// Remove once @eslint/css-tree forwards allowNestedRules for @supports.
// https://github.com/eslint/csstree/issues/175
const customSyntax: typeof tailwind4 = defaults => {
  const syntax = tailwind4(defaults)
  syntax.atrule.supports = {
    parse: {
      prelude() {
        return this.createSingleNodeList(this.Condition('supports'))
      },
      block(...args) {
        return this.Block(...args)
      },
    },
  }
  return syntax
}

export const cssConfig: Config = {
  name: 'css/overrides',
  files: cssFiles,
  plugins: { css, cssicorn },
  language: 'css/css',
  languageOptions: { customSyntax },
  rules: {
    'css/no-invalid-at-rule-placement': 'error',
    'css/no-invalid-named-grid-areas': 'error',
    'css/no-unmatchable-selectors': 'error',

    'cssicorn/no-clamped-values': 'error',
    'cssicorn/no-declarations-after-nested-rules': 'warn',
    'cssicorn/no-ineffective-keyframe-declarations': 'error',
    'cssicorn/no-ineffective-selector-properties': 'error',
    'cssicorn/no-redundant-functions': 'warn',
    'cssicorn/no-redundant-nested-style-rules': 'warn',
    'cssicorn/no-redundant-nesting-selector': 'warn',
    'cssicorn/prefer-clamp': 'warn',
    'cssicorn/prefer-media-feature-range-syntax': 'warn',
    'cssicorn/prefer-modern-syntax': 'warn',
    'cssicorn/require-property-descriptors': 'error',
    'cssicorn/no-useless-is': 'warn',
  },
}
