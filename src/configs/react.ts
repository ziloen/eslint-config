import eslintReact from '@eslint-react/eslint-plugin'
import { defineConfig, type Config } from 'eslint/config'
import { cwd } from 'node:process'
import { noInvalidHtmlAttribute } from './no-invalid-html-attribute'
import { typescript } from './typescript'



export function react(
  options?: {
    project?: string | string[] | true
    tsconfigRootDir?: string
  }
): Config[] {
  return defineConfig(
    typescript(options),
    {
      name: 'react/jsx-type-information',
      files: ['**/*.jsx'],
      languageOptions: {
        // no-leaked-conditional-rendering also needs type information in JSX.
        parserOptions: {
          project: options?.project ?? false,
          projectService: !options?.project,
          tsconfigRootDir: options?.tsconfigRootDir ?? cwd(),
        },
      },
    },
    {
      name: 'react/override',
      files: ['**/*.jsx', '**/*.tsx'],
      plugins: {
        react: {
          rules: {
            'no-invalid-html-attribute': noInvalidHtmlAttribute
          }
        },
        ...eslintReact.configs.all.plugins
      },
      languageOptions: {
        parserOptions: {
          ecmaFeatures: {
            jsx: true
          },
        },
      },
      settings: {
        react: {
          version: '18'
        }
      },
      rules: {
        /** ✅需要 key */
        '@eslint-react/no-missing-key': 'error',

        /** 简写 <React.Fragment></React.Fragment> => <></> */
        '@eslint-react/jsx-shorthand-fragment': 'warn',

        /** 避免错误用法 */
        'react/no-invalid-html-attribute': 'warn',
        '@eslint-react/dom/no-unknown-property': 'warn',

        /** 避免 `<>{items.length && <div></div>}</>` 意外渲染 `0` */
        '@eslint-react/no-leaked-conditional-rendering': 'error',
      }
    }
  )
}