import { typescript } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(typescript())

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
