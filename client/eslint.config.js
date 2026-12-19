import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'

// Match URL schemes even when the browser would discard embedded whitespace.
const javascriptUrlPattern = /^[\x00-\x20]*j[\t\r\n]*a[\t\r\n]*v[\t\r\n]*a[\t\r\n]*s[\t\r\n]*c[\t\r\n]*r[\t\r\n]*i[\t\r\n]*p[\t\r\n]*t[\t\r\n]*:/i.toString()
const executableTemplateNodes = [
  'CallExpression',
  'NewExpression',
  'AssignmentExpression',
  'UpdateExpression',
  'ArrowFunctionExpression',
  'FunctionExpression',
  'SequenceExpression',
  'AwaitExpression',
  'YieldExpression',
  'TaggedTemplateExpression',
  'UnaryExpression[operator="delete"]',
  'VOnExpression',
]

export default defineConfigWithVueTs(
  globalIgnores(['dist/**', 'coverage/**']),
  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    linterOptions: { noInlineConfig: true },
    rules: {
      'no-script-url': 'error',
      'vue/no-restricted-component-options': [
        'error',
        { name: 'template', message: 'Use a linted Vue single-file component for templates.' },
      ],
    },
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/v-on-handler-style': ['error', ['method', 'inline-function']],
      'vue/no-v-html': 'error',
      'vue/no-restricted-html-elements': ['error', 'script'],
      'vue/no-restricted-static-attribute': [
        'error',
        '/^on[a-z]/i',
        { key: '/.*/', value: javascriptUrlPattern },
        { key: 'is', value: '/^script$/i' },
      ],
      'vue/no-restricted-v-bind': [
        'error',
        '/^on[a-z]/i',
        '/^(srcdoc|innerHTML|outerHTML)$/i',
        { argument: null, message: 'Bind explicit attributes and use named event handlers.' },
      ],
      'vue/no-restricted-syntax': [
        'error',
        {
          selector: `VExpressionContainer :matches(${executableTemplateNodes.join(', ')})`,
          message: 'Keep executable logic in typed scripts and use declarative template bindings and named handlers.',
        },
        {
          selector: `VExpressionContainer :matches(Literal[value=${javascriptUrlPattern}], TemplateElement[value.cooked=${javascriptUrlPattern}])`,
          message: 'JavaScript URLs are prohibited.',
        },
        {
          selector: 'VAttribute[directive=true][key.name.name="on"][key.argument=null]',
          message: 'Bind named handlers to explicit events.',
        },
        {
          selector: 'VAttribute[directive=true][key.name.name="bind"][key.argument.type="VExpressionContainer"]',
          message: 'Bind explicit attribute names.',
        },
        {
          selector: 'VElement[name="template"] VElement[rawName=/^script$/i], VAttribute[directive=true][key.argument.name="is"] Literal[value=/^script$/i]',
          message: 'Script elements are prohibited in Vue templates.',
        },
      ],
    },
  },
)
