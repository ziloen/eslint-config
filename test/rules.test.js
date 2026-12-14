import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const eslint = new ESLint()

test('warns when Array.from is followed by a separate map', async () => {
  const filePath = 'example.js'
  const [before] = await eslint.lintText('Array.from([1, 2]).map(x => x * 2)', { filePath })
  assert.deepEqual(before.messages.map(({ ruleId, severity }) => [ruleId, severity]), [
    ['unicorn/prefer-array-from-map', 1],
  ])

  const [after] = await eslint.lintText('Array.from([1, 2], x => x * 2)', { filePath })
  assert.deepEqual(after.messages, [])
})

test('warns on CSS media prefixes and fixes them to inclusive ranges', async () => {
  const filePath = 'styles/layout.css'
  const source = '@media (min-width: 768px) { .card { display: grid } }'
  const [before] = await eslint.lintText(source, { filePath })
  assert.deepEqual(before.messages.map(({ ruleId, severity }) => [ruleId, severity]), [
    ['cssicorn/prefer-media-feature-range-syntax', 1],
  ])

  const [after] = await new ESLint({ fix: true }).lintText(source, { filePath })
  assert.equal(after.output, '@media (width >= 768px) { .card { display: grid } }')
  assert.deepEqual(after.messages, [])
})
