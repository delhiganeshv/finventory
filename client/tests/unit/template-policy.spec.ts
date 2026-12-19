// @vitest-environment node
import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

const eslint = new ESLint()
const policyRules = new Set([
  'vue/no-restricted-syntax',
  'vue/no-restricted-static-attribute',
  'vue/no-restricted-v-bind',
  'vue/no-restricted-html-elements',
  'vue/v-on-handler-style',
  'vue/no-v-html',
])

// These source strings are parsed by ESLint only; they are never rendered or executed.
async function policyErrors(template: string) {
  const [result] = await eslint.lintText(`<template>${template}</template>`, {
    filePath: 'policy-sample.vue',
  })
  if (!result) throw new Error('ESLint returned no result')
  expect(result.fatalErrorCount).toBe(0)
  return result.messages.filter((message) => message.ruleId && policyRules.has(message.ruleId))
}

describe('no inline JavaScript in Vue templates', () => {
  it('rejects runtime template strings in component definitions', async () => {
    const [result] = await eslint.lintText(
      'import { defineComponent } from "vue"; export default defineComponent({ template: "<button>Go</button>" })',
      { filePath: 'policy-sample.ts' },
    )
    expect(result?.messages.some((message) => message.ruleId === 'vue/no-restricted-component-options')).toBe(true)
  })

  it.each([
    '<button @click="activate">Go</button>',
    '<input v-model="value">',
    '<p v-if="ready && value === 2">Ready</p>',
  ])('permits declarative bindings (%s)', async (template) => {
    expect(await policyErrors(template)).toEqual([])
  })

  it.each([
    '<button @click="activate()">Go</button>',
    '<button @click="count++">Go</button>',
    '<button @click="activate(); count++">Go</button>',
    '<button v-for="item in items" :key="item.id" @click="() => activate(item)">Go</button>',
    '<span :title="format(value)" />',
    '<span>{{ count = 2 }}</span>',
    '<a :href="\'javascript:activate()\'">Go</a>',
    '<a :href="\'java\\tscript:activate()\'">Go</a>',
    '<a href="javascript:activate()">Go</a>',
    '<button onclick="activate()">Go</button>',
    '<button :onclick="activate">Go</button>',
    '<div v-bind="{ innerHTML: markup }" />',
    '<iframe v-bind="{ srcdoc: markup }" />',
    '<button v-bind="{ onclick: handler }">Go</button>',
    '<div v-bind="attributes" />',
    '<div :[attribute]="value" />',
    '<div :outerHTML="markup" />',
    '<button v-on="handlers">Go</button>',
    '<div v-html="markup" />',
    '<script>activate()</script>',
    '<SCRIPT>activate()</SCRIPT>',
    '<component is="script">activate()</component>',
    '<component :is="\'script\'">activate()</component>',
  ])('rejects prohibited patterns (%s)', async (template) => {
    expect(await policyErrors(template)).not.toEqual([])
  })
})
