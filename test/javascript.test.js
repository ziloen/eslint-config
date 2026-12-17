import { javascript } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(javascript)

for (const extension of ['js', 'mjs', 'cjs']) {
  testRule(`src/example.${extension}`, 'max-lines', {
    severity: 1,
    invalid: 'run()\n'.repeat(601),
    valid: 'run()\n'.repeat(600),
  })

  testRule(`src/example.test.${extension}`, 'max-lines', {
    severity: 1,
    invalid: 'run()\n'.repeat(1501),
    valid: 'run()\n'.repeat(1500),
  })
}

testRule('example.js', 'no-debugger', {
  severity: 2,
  invalid: 'function run() { debugger; return 1 }',
  valid: 'function run() { return 1 }',
})

testRule('example.js', 'eqeqeq', {
  severity: 2,
  invalid: 'const matches = value => value == 1',
  valid: 'const matches = value => value == null',
})

testRule('example.js', 'unicorn/prefer-array-from-map', {
  severity: 1,
  invalid: 'Array.from([1, 2]).map(x => x * 2)',
  valid: 'Array.from([1, 2], x => x * 2)',
})

testRule('example.js', 'regexp/no-unused-capturing-group', {
  severity: 2,
  invalid: "'abc'.replace(/(a)/, 'b')",
  valid: "'abc'.replace(/(a)/, '$1b')",
})

testRule('example.js', 'sonarjs/cognitive-complexity', {
  severity: 2,
  // Six nested conditions score 21, five score 15 (the allowed limit).
  invalid: 'function run(a, b, c, d, e, f) { if (a) if (b) if (c) if (d) if (e) if (f) return 1 }',
  valid: 'function run(a, b, c, d, e) { if (a) if (b) if (c) if (d) if (e) return 1 }',
})

testRule('layout.css', 'css/no-invalid-at-rule-placement', {
  severity: 2,
  invalid: '.card { display: grid }\n@import "theme.css";',
  valid: '@import "theme.css";\n.card { display: grid }',
})

testRule('supports.css', 'cssicorn/no-redundant-nested-style-rules', {
  severity: 1,
  invalid: 'select { @supports (appearance: base-select) { & { appearance: base-select } } }',
  valid: 'select { @supports (appearance: base-select) { &, &::picker(select) { appearance: base-select } } }',
})

testRule('layout.css', 'cssicorn/prefer-media-feature-range-syntax', {
  severity: 1,
  invalid: '@media (min-width: 768px) { .card { display: grid } }',
  valid: '@media (width >= 768px) { .card { display: grid } }',
  fix: true,
})

const theme = '@theme { --color-*: initial; --color-brand: #123456; }'
testRule('tailwind.css', 'cssicorn/prefer-media-feature-range-syntax', {
  severity: 1,
  invalid: `${theme}\n@media (min-width: 768px) { .card { @apply hover:bg-brand; } }`,
  valid: `${theme}\n@media (width >= 768px) { .card { @apply hover:bg-brand; } }`,
  fix: true,
})
