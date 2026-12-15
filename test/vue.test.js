import { vue } from '@ziloen/eslint-config'
import { createRuleTest } from './test-rule.js'

const testRule = createRuleTest(vue())

testRule('Panel.vue', 'vue/require-v-for-key', {
  severity: 2,
  invalid: '<template><div v-for="item in items">{{ item }}</div></template>',
  valid: '<template><div v-for="item in items" :key="item">{{ item }}</div></template>',
})

testRule('Panel.vue', '@typescript-eslint/only-throw-error', {
  severity: 2,
  invalid: '<script setup lang="ts">function fail(reason: string) { throw reason }</script>',
  valid: '<script setup lang="ts">function fail(reason: Error) { throw reason }</script>',
})
