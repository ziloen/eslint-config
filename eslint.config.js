import { defineConfig } from 'eslint/config'
import { react, vue } from './dist/index.js'

const project = './tsconfig.json'

export default defineConfig(
  react({ project }),
  vue({ project })
)
