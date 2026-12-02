import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input'
import { FormField } from './form-field'

const meta = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'Membership number' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true, placeholder: 'Disabled' } }

export const WithValue: Story = {
  args: { defaultValue: 'RSA-2024-000123' },
}

/**
 * Active vs disabled contract. An active (editable) input always has a solid
 * WHITE fill (`bg-card`) so it never reads as disabled; a disabled input keeps
 * a muted grey fill so locked fields stay visibly locked. This holds even when
 * the field sits on a tinted/muted panel (the inline-edit form case), which is
 * why `bg-card` is solid rather than transparent.
 */
export const ActiveVsDisabled: Story = {
  render: () => (
    <div
      style={{ width: 420, display: 'grid', gap: 16, padding: 16, borderRadius: 12 }}
      className="bg-muted/30 border border-border"
    >
      <FormField label="Active (editable)" htmlFor="in-active">
        <Input id="in-active" defaultValue="Work cases end to end." />
      </FormField>
      <FormField label="Disabled (locked)" htmlFor="in-disabled">
        <Input id="in-disabled" defaultValue="Case workers" disabled />
      </FormField>
    </div>
  ),
}
