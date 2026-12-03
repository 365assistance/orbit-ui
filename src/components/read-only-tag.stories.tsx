import type { Meta, StoryObj } from '@storybook/react-vite'
import { ReadOnlyTag } from './read-only-tag'
import { RowActions } from './row-actions'
import { Pencil, Trash2 } from 'lucide-react'

const meta = {
  title: 'Patterns/ReadOnlyTag',
  component: ReadOnlyTag,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The "this entity cannot be edited" affordance for a data table actions column. Use in place of a RowActions kebab for SYSTEM / managed / externally-owned rows that the user cannot edit or delete (system variables, system object types, Xero-synced rates). A quiet lock + label, not an actionable control.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ReadOnlyTag>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <ReadOnlyTag />,
}

export const CustomLabel: Story = {
  render: () => <ReadOnlyTag label="System managed" />,
}

/**
 * How it reads in an actions column: an editable row shows the RowActions kebab,
 * a locked (system) row shows the ReadOnlyTag instead.
 */
export const InActionsColumn: Story = {
  render: () => (
    <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">{'{{member_first_name}}'}</span>
        <RowActions
          label="Actions for member_first_name"
          items={[
            { label: 'Manage', icon: Pencil, onSelect: () => {} },
            { separator: true },
            { label: 'Delete', icon: Trash2, tone: 'danger', onSelect: () => {} },
          ]}
        />
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">{'{{policy_number}}'}</span>
        <ReadOnlyTag />
      </div>
    </div>
  ),
}
