import { typescript } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(typescript())

// JavaScript gets syntax checks without a TypeScript project or only-throw-error.
for (const extension of ['js', 'mjs', 'cjs']) {
  testRule(`example.${extension}`, '@typescript-eslint/default-param-last', {
    severity: 2,
    invalid: 'function fail(message = "failed", code) { throw message }',
    valid: 'function fail(code, message = "failed") { throw message }',
  })
}

testRule('example.ts', '@typescript-eslint/prefer-enum-initializers', {
  severity: 2,
  invalid: 'enum State { Active }',
  valid: 'enum State { Active = 1 }',
})

testRule('example.ts', '@typescript-eslint/only-throw-error', {
  severity: 2,
  invalid: 'function fail(reason: unknown) { throw reason }',
  valid: 'function fail(reason: Error) { throw reason }',
})
