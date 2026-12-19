import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h } from 'vue'
import { afterEach, expect, it, vi } from 'vitest'
import UiButton from '../../src/components/UiButton.vue'
import UiCard from '../../src/components/UiCard.vue'
import UiChip from '../../src/components/UiChip.vue'
import UiField from '../../src/components/UiField.vue'

enableAutoUnmount(afterEach)

it('defaults to a non-submitting button and suppresses activation while loading or disabled', async () => {
  const activate = vi.fn()
  const wrapper = mount(UiButton, {
    attrs: { onClick: activate },
    slots: { default: 'Save entry' },
  })
  const button = wrapper.get('button')
  expect(button.attributes('type')).toBe('button')
  button.element.click()
  expect(activate).toHaveBeenCalledTimes(1)

  await wrapper.setProps({ loading: true })
  button.element.click()
  expect(activate).toHaveBeenCalledTimes(1)
  expect(button.element.disabled).toBe(true)

  await wrapper.setProps({ loading: false, disabled: true })
  button.element.click()
  expect(activate).toHaveBeenCalledTimes(1)

  await wrapper.setProps({ disabled: false, type: 'submit' })
  expect(button.attributes('type')).toBe('submit')
  button.element.click()
  expect(activate).toHaveBeenCalledTimes(2)
})

it('associates a field label, supporting text and validation with the input', async () => {
  const wrapper = mount(UiField, {
    props: {
      id: 'description', label: 'Description', modelValue: '', required: true,
      hint: 'Use a short label.', error: 'Required description',
    },
  })
  const input = wrapper.get('input')
  expect(wrapper.get('label').attributes('for')).toBe(input.attributes('id'))
  expect(input.element.required).toBe(true)
  expect(input.attributes('aria-invalid')).toBe('true')
  const describedBy = input.attributes('aria-describedby')?.split(/\s+/) ?? []
  const descriptions = describedBy.map((id) => wrapper.get(`[id="${id}"]`).text())
  expect(descriptions.join(' ')).toContain('Required description')
  expect(descriptions.join(' ')).toContain('Use a short label.')
  await input.setValue('Synthetic entry')
  expect(wrapper.emitted('update:modelValue')).toEqual([['Synthetic entry']])

  await wrapper.setProps({ error: '', disabled: true })
  expect(input.attributes('aria-invalid')).not.toBe('true')
  expect(input.element.disabled).toBe(true)
  expect(wrapper.text()).not.toContain('Required description')
})

it('preserves raw input values for the amount and date fields', async () => {
  const wrapper = mount(UiField, {
    props: { id: 'amount', label: 'Amount', modelValue: '', kind: 'amount', hint: 'Enter the value.', error: 'Required amount' },
  })
  expect(wrapper.text()).toContain('₹')
  const describedBy = wrapper.get('input').attributes('aria-describedby')?.split(/\s+/) ?? []
  expect(describedBy).toEqual(['amount-currency', 'amount-hint', 'amount-error'])
  expect(wrapper.get('[id="amount-currency"]').text()).toBe('Indian rupees')
  await wrapper.get('input').setValue('12458900.001')
  expect(wrapper.emitted('update:modelValue')).toEqual([['12458900.001']])

  const date = mount(UiField, {
    props: { id: 'date', label: 'Date', modelValue: '', kind: 'date' },
  })
  expect(date.get('input').element.type).toBe('date')
  await date.get('input').setValue('2026-12-19')
  expect(date.emitted('update:modelValue')).toEqual([['2026-12-19']])
})

it('uses a native select and reports the selected value', async () => {
  const wrapper = mount(UiField, {
    props: { id: 'account', label: 'Account', modelValue: 'cash', kind: 'select' },
    slots: { default: () => [h('option', { value: 'cash' }, 'Cash'), h('option', { value: 'wallet' }, 'Wallet')] },
  })
  const select = wrapper.get('select')
  expect(select.element.value).toBe('cash')
  await select.setValue('wallet')
  expect(wrapper.emitted('update:modelValue')).toEqual([['wallet']])
})

it('uses button semantics only for interactive cards and respects disabled cards', async () => {
  const clicked = vi.fn()
  const wrapper = mount(UiCard, {
    attrs: { onClick: clicked }, slots: { default: 'Account details' },
  })
  expect(wrapper.find('button').exists()).toBe(false)
  await wrapper.setProps({ interactive: true })
  const card = wrapper.get('button')
  expect(card.attributes('type')).toBe('button')
  card.element.click()
  expect(clicked).toHaveBeenCalledTimes(1)
  await wrapper.setProps({ disabled: true })
  card.element.click()
  expect(clicked).toHaveBeenCalledTimes(1)
})

it('exposes a filter chip selection through aria-pressed and disables native activation', async () => {
  const clicked = vi.fn()
  const wrapper = mount(UiChip, { attrs: { onClick: clicked }, slots: { default: 'Income only' } })
  const chip = wrapper.get('button')
  expect(chip.attributes('aria-pressed')).toBe('false')
  chip.element.click()
  expect(clicked).toHaveBeenCalledTimes(1)
  await wrapper.setProps({ selected: true, disabled: true })
  expect(chip.attributes('aria-pressed')).toBe('true')
  chip.element.click()
  expect(clicked).toHaveBeenCalledTimes(1)
})
