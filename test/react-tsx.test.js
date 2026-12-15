import { react } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(react())

testRule('App.tsx', '@eslint-react/dom/no-unknown-property', {
  severity: 1,
  invalid: 'const view = <svg><path stroke-width="1" /></svg>',
  valid: 'const view = <svg><path strokeWidth="1" /></svg>',
})

testRule('App.tsx', 'react/no-invalid-html-attribute', {
  severity: 1,
  invalid: 'const view = <a rel="invalid" />',
  valid: 'const view = <a rel="noopener" />',
})
