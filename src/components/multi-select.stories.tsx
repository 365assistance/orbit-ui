import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { MultiSelect } from './multi-select'

const meta = {
  title: 'Forms/MultiSelect',
  component: MultiSelect,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof MultiSelect>

export default meta
type Story = StoryObj<typeof meta>

const tenants = [
  { value: '365', label: '365 Assistance', description: 'Primary production tenant' },
  { value: 'orbit', label: 'Orbit365 Platform', description: 'Platform / internal tooling' },
  { value: 'reach', label: 'Reach', description: 'Reach member portal tenant' },
  { value: 'renewals', label: 'Renewals', description: 'Renewal portal tenant' },
  { value: 'sandbox', label: 'Sandbox', description: 'Non-production sandbox' },
]

export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['365'])
    return (
      <div style={{ width: 380 }}>
        <MultiSelect
          value={value}
          onChange={setValue}
          options={tenants}
          placeholder="Add tenants"
          searchPlaceholder="Search tenants…"
          aria-label="Tenant access"
        />
      </div>
    )
  },
}

export const WithCount: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['365', 'orbit', 'reach'])
    return (
      <div style={{ width: 380 }}>
        <MultiSelect
          value={value}
          onChange={setValue}
          options={tenants}
          showCount
          placeholder="Add tenants"
          searchPlaceholder="Search tenants…"
          aria-label="Tenant access"
        />
      </div>
    )
  },
}

export const WithLockedValue: Story = {
  render: () => {
    // The baseline tenant is locked: it renders as a lock chip, has no remove
    // affordance, and isn't offered in the dropdown. onChange never includes it.
    const [value, setValue] = React.useState<string[]>(['orbit'])
    return (
      <div style={{ width: 380 }}>
        <MultiSelect
          value={value}
          onChange={setValue}
          options={tenants}
          lockedValues={['365']}
          showCount
          placeholder="Add tenants"
          searchPlaceholder="Search tenants…"
          aria-label="Tenant access"
        />
      </div>
    )
  },
}

export const Empty: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>([])
    return (
      <div style={{ width: 380 }}>
        <MultiSelect value={value} onChange={setValue} options={tenants} placeholder="Add tenants" />
      </div>
    )
  },
}

/** Tab out of an open list: it closes and focus moves on to the next field. */
export const ClosesOnTab: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>([])
    return (
      <div style={{ width: 380, display: 'grid', gap: 12 }}>
        <MultiSelect value={value} onChange={setValue} options={tenants} placeholder="Add tenants" aria-label="Tenant access" />
        <input aria-label="Next field" />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Tenant access' }))
    await expect(page.getByRole('listbox')).toBeVisible()
    await userEvent.tab()
    await expect(page.queryByRole('listbox')).toBeNull()
    await expect(canvas.getByLabelText('Next field')).toHaveFocus()
  },
}
