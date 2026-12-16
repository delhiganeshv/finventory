import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'

export default defineConfigWithVueTs(
  globalIgnores(['dist/**', 'coverage/**']),
  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
)
