import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { Textarea } from './textarea'
import { Label } from './label'
import { FormField } from './form-field'

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <Textarea placeholder="Describe this policy..." />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: 420, display: 'grid', gap: 6 }}>
      <Label htmlFor="desc">Description</Label>
      <Textarea id="desc" placeholder="What does this policy allow?" />
    </div>
  ),
}

export const InFormField: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <FormField label="Description" htmlFor="d2" hint="Optional. Explain the intent of this policy.">
        <Textarea id="d2" rows={4} defaultValue={'Allows finance users to read and update\ninvoice records for their own tenant.'} />
      </FormField>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <Textarea disabled defaultValue="This field is read-only." />
    </div>
  ),
}

/**
 * Active vs disabled contract. An active (editable) textarea always has a solid
 * WHITE fill (`bg-card`) so it never reads as disabled; a disabled textarea
 * keeps a muted grey fill so locked fields stay visibly locked. Shown here on a
 * tinted/muted panel (the inline-edit form case) to prove the white fill holds
 * against a grey surface.
 */
export const ActiveVsDisabled: Story = {
  render: () => (
    <div
      style={{ width: 420, display: 'grid', gap: 16, padding: 16, borderRadius: 12 }}
      className="bg-muted/30 border border-border"
    >
      <FormField label="Active (editable)" htmlFor="ta-active" hint="White fill = you can type here.">
        <Textarea id="ta-active" rows={3} defaultValue="Work cases end to end." />
      </FormField>
      <FormField label="Disabled (locked)" htmlFor="ta-disabled" hint="Grey fill = locked on purpose.">
        <Textarea id="ta-disabled" rows={3} disabled defaultValue="Locked identity field." />
      </FormField>
    </div>
  ),
}
