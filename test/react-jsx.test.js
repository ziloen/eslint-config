import { react } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(react())

testRule('View.jsx', '@eslint-react/no-leaked-conditional-rendering', {
  severity: 2,
  invalid: 'const count = [].length; const view = <div>{count && <span />}</div>',
  valid: 'const count = [].length; const view = <div>{count > 0 && <span />}</div>',
})
