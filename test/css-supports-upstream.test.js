import css from '@eslint/css'
import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { tailwind4 } from 'tailwind-csstree'

// https://github.com/eslint/csstree/issues/175
test('nested @supports still needs the customSyntax workaround', async () => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: {
      files: ['**/*.css'],
      plugins: { css },
      language: 'css/css',
      languageOptions: { customSyntax: tailwind4 },
    },
  })
  const [result] = await eslint.lintText('a { @supports (display: grid) { & {} } }', {
    filePath: 'example.css',
    warnIgnored: false,
  })

  assert.ok(
    result.fatalErrorCount > 0,
    'Upstream now parses nested @supports. Restore customSyntax: tailwind4 in src/configs/css.ts and remove this test.',
  )
})
