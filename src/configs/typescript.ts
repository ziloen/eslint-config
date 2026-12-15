import type { Config } from 'eslint/config'
import { defineConfig } from 'eslint/config'
import { cwd } from 'node:process'
import type { FlatConfig } from 'typescript-eslint'
import tseslint from 'typescript-eslint'
import { cssFiles } from './css'
import { javascript, scriptExtensions } from './javascript'

let loaded = false

export function typescript({
  project,
  tsconfigRootDir = cwd(),
}: {
  project?: string | string[] | true
  tsconfigRootDir?: string
} = {}): Config[] {
  if (loaded) {
    return []
  }

  loaded = true

  const parserOptions: FlatConfig.ParserOptions =
    project === true
      ? { projectService: true }
      : project
        ? { project }
        : {
          projectService: {
            allowDefaultProject: ['./*.{js,mjs,cjs}'],
            defaultProject: './tsconfig.json',
          },
          tsconfigRootDir,
        }

  return defineConfig(
    javascript,
    {
      name: 'typescript/type-checked/project',
      ignores: cssFiles,
      extends: [tseslint.configs.strictTypeChecked],
      languageOptions: { parserOptions },
    },
    {
      name: 'typescript/overrides',
      files: [`**/*.${scriptExtensions}`, '**/*.vue'],
      languageOptions: {
        parser: tseslint.parser,
        sourceType: 'module',
        parserOptions: {
          ecmaVersion: 'latest',

          jsDocParsingMode: 'none',
          extraFileExtensions: ['.vue'],
          ...parserOptions,
        },
      },
      rules: {
        /** ✅禁止不必要的 await */
        // '@typescript-eslint/await-thenable': 'warn',

        /** 分离 type import */
        '@typescript-eslint/consistent-type-imports': 'warn',

        /** 可选参数必须放在最后 */
        'default-param-last': 'off',
        '@typescript-eslint/default-param-last': 'error',

        /** 🔒禁止使用 void 函数的返回值 ("off" 因为 return voidExpression() 这种缩写 { voidExpress(); return }  也会报错) */
        '@typescript-eslint/no-confusing-void-expression': [
          'off',
          {
            ignoreArrowShorthand: true,
          },
        ],

        '@typescript-eslint/no-deprecated': 'off',

        /** ✅允许显式 any */
        '@typescript-eslint/no-explicit-any': 'off',

        /** ✅允许未处理的 Promise */
        '@typescript-eslint/no-floating-promises': 'off',

        /**
         * 以下也会被视为无效 void 类型，故关闭
         * ```ts
         * declare function a(): void | number;
         * ```
         */
        '@typescript-eslint/no-invalid-void-type': 'off',

        /** 🔒不允许隐式 eval */
        // "no-implied-eval": "off",
        // "@typescript-eslint/no-implied-eval": "error",

        /** 禁止 for 循环内声明的函数引用函数外变量 */
        'no-loop-func': 'error',

        /** 禁止 promise 错误用法 */
        '@typescript-eslint/no-misused-promises': [
          'error',
          {
            /** 允许快捷写法 */
            checksVoidReturn: false,
          },
        ],

        /** 允许非空断言 */
        '@typescript-eslint/no-non-null-assertion': 'off',

        /** ✅禁止冗余类型定义 */
        '@typescript-eslint/no-redundant-type-constituents': 'warn',

        'no-restricted-syntax': [
          'warn',
          /**
           * 使用 `#private` 替代 `private` 访问修饰符
           */
          {
            selector: ':matches(PropertyDefinition, MethodDefinition)[accessibility="private"]',
            message: 'Use `#private` instead ',
          },
          /**
           * 多余的 `public` 访问修饰符
           */
          {
            selector: ':matches(PropertyDefinition, MethodDefinition)[accessibility="public"]',
            message: 'Unnecessary `public` access modifier, just remove it',
          },
        ],

        /** 🔒Disallow throwing literals as exceptions. */
        '@typescript-eslint/only-throw-error': [
          'error',
          {
            allowThrowingAny: false,
            allowThrowingUnknown: false,
          },
        ],

        /**
         * 🔒不必要的条件判断
         *
         * 因为有时类型不正确，autofix 会导致运行时错误，故关闭
         */
        '@typescript-eslint/no-unnecessary-condition': 'off',

        /**
         * `function asType<T>(val: any): asserts val is T { }` 也会被被认作多余的类型参数
         */
        '@typescript-eslint/no-unnecessary-type-parameters': 'off',

        /**
         * ✅不必要的类型断言
         *
         * 因为有时类型不正确，autofix 会导致 TS 错误，故关闭
         */
        '@typescript-eslint/no-unnecessary-type-assertion': 'off',

        /** 警告未使用的表达式 */
        '@typescript-eslint/no-unused-expressions': [
          'warn',
          {
            allowShortCircuit: true,
            enforceForJSX: true,
          },
        ],

        /** 允许未使用变量 */
        '@typescript-eslint/no-unused-vars': 'off',

        /**
         * FIXME: 误报
         * ```ts
         * const a = ["", ""] as [string, string] | null;
         *
         * const [b = "", c] = a ?? []; // [string, string] | []
         * //       ^ 这里会被误报 b 的默认值是多余的，但实际上 a 可能是 null，导致 b 是 undefined
         * ```
         */
        '@typescript-eslint/no-useless-default-assignment': ['warn'],

        /** 🔒要求 enum 成员显式赋值，避免增删或调整成员顺序导致值发生变化 */
        '@typescript-eslint/prefer-enum-initializers': 'error',

        '@typescript-eslint/prefer-nullish-coalescing': [
          'warn',
          {
            ignorePrimitives: {
              bigint: true,
              boolean: true,
              number: true,
              string: true,
            },
          },
        ],

        /**
         * 数组排序需显式指明排序方法，默认行为可能并不是想要的结果
         * ```ts
         * [1, 2, 3, 10, 20, 30].sort(); //→ [1, 10, 2, 20, 3, 30]
         * ```
         */
        '@typescript-eslint/require-array-sort-compare': ['error'],

        '@typescript-eslint/require-await': 'off',

        /** ✅模板字符串只允许数字字符串 */
        '@typescript-eslint/restrict-template-expressions': [
          'error',
          {
            allowAny: false,
            allowArray: false,
            allowBoolean: false,
            allowNullish: false,
            allowNumber: true,
            allowRegExp: false,
          },
        ],

        /** 允许可合为一个联合类型的函数声明多个函数签名 */
        '@typescript-eslint/unified-signatures': 'off',
      },
    },
    {
      name: 'typescript/disable-js-type-check',
      files: ['**/*.{js,mjs,cjs,jsx}'],
      extends: [tseslint.configs.disableTypeChecked],
    },
    {
      name: 'typescript/dts-overrides',
      files: ['**/*.d.ts'],
      rules: {
        'no-var': 'off',
        '@typescript-eslint/consistent-type-imports': 'off',
        '@typescript-eslint/no-empty-object-type': 'off',
      },
    },
  )
}
