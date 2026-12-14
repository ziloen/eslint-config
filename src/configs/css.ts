import css from '@eslint/css'
import cssicorn from 'eslint-cssicorn'
import type { Config } from 'eslint/config'

export const cssFiles: string[] = ['**/*.css']

export const cssConfig: Config = {
  name: 'css/overrides',
  files: cssFiles,
  plugins: { css, cssicorn },
  language: 'css/css',
  rules: {
    /** 🔧使用 (width >= 768px) 替代 (min-width: 768px) */
    'cssicorn/prefer-media-feature-range-syntax': 'warn',
  },
}
