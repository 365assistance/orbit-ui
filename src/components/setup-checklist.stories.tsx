import type { Meta, StoryObj } from '@storybook/react-vite'
import { SetupChecklist, type ChecklistStep } from './setup-checklist'

const steps: ChecklistStep[] = [
  { key: 'client', title: 'Client and program', description: 'Billing model, invoiced party and the active list.', status: 'done', actionLabel: 'Review' },
  { key: 'basics', title: 'Product basics', description: 'Name, segment and membership model.', status: 'current', actionLabel: 'Continue' },
  { key: 'entitlements', title: 'Entitlements', description: 'Benefits, caps, metro and rural limits, and who pays.', status: 'todo', actionLabel: 'Open' },
  { key: 'pricing', title: 'Pricing and fees', description: 'Unit price, callout, NFJ basis, CPI and GST.', status: 'todo', actionLabel: 'Open' },
  { key: 'review', title: 'Review and sign-off', description: 'Preview and send for commercial sign-off.', status: 'todo', actionLabel: 'Open' },
]

const meta = {
  title: 'Components/SetupChecklist',
  component: SetupChecklist,
  tags: ['autodocs'],
  args: { title: 'Set up the commercial product', subtitle: 'Work through each step, then send for sign-off.', steps, onAction: () => {} },
} satisfies Meta<typeof SetupChecklist>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const NotStarted: Story = { args: { steps: steps.map((s, i) => ({ ...s, status: i === 0 ? 'current' : 'todo' })) } }
export const AllComplete: Story = { args: { steps: steps.map((s) => ({ ...s, status: 'done', actionLabel: 'Review' })) } }
