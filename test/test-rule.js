import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'

/**
 * @typedef {object} RuleTestCase
 * @property {1 | 2} severity Expected warning (1) or error (2).
 * @property {string} invalid Code that triggers the rule exactly once.
 * @property {string} valid Code that produces no diagnostics.
 * @property {boolean} [fix=false] Check that autofixing invalid produces valid.
 */

/**
 * @param {import('eslint/config').Config[]} config
 * @returns {(filePath: string, ruleId: string, testCase: RuleTestCase) => void}
 */
export function createRuleTest(config) {
  /** @type {ESLint.Options} */
  const options = {
    cwd: join(import.meta.dirname, 'fixtures'),
    // Prevent the repository's eslint.config.js from masking missing rules.
    overrideConfigFile: true,
    overrideConfig: config,
  }
  const eslint = new ESLint(options)

  return function testRule(filePath, ruleId, { severity, invalid, valid, fix = false }) {
    test(`${filePath} — ${ruleId}`, async () => {
      const [before] = await eslint.lintText(invalid, { filePath })
      assert.deepEqual(
        before.messages.map(({ ruleId, severity, message }) => [ruleId ?? message, severity]),
        [[ruleId, severity]],
      )

      const [after] = await eslint.lintText(valid, { filePath })
      assert.deepEqual(after.messages, [])

      if (fix) {
        const [fixed] = await new ESLint({ ...options, fix: true }).lintText(invalid, { filePath })
        assert.equal(fixed.output, valid)
        assert.deepEqual(fixed.messages, [])
      }
    })
  }
}
