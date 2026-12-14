import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { SingleSelect } from './single-select'

const options = [
  { value: 'vga', label: 'VGA' },
  { value: 'toyota', label: 'Toyota Finance' },
  { value: 'kinto', label: 'Kinto' },
  { value: 'turo', label: 'Turo' },
  { value: 'zurich', label: 'Zurich' },
  { value: '365', label: '365 Retail' },
]

const meta = {
  title: 'Components/SingleSelect',
  component: SingleSelect,
  tags: ['autodocs'],
  args: { options, placeholder: 'Select a client', fullWidth: true },
} satisfies Meta<typeof SingleSelect>

export default meta
type Story = StoryObj<typeof meta>

function Controlled(args: React.ComponentProps<typeof SingleSelect>) {
  const [v, setV] = React.useState(args.value ?? '')
  return <div style={{ maxWidth: 320 }}><SingleSelect {...args} value={v} onChange={setV} /></div>
}

export const Default: Story = { render: (args) => <Controlled {...args} /> }
export const Preselected: Story = { render: (args) => <Controlled {...args} value="toyota" /> }
export const Disabled: Story = { args: { disabled: true, value: 'kinto' }, render: (args) => <Controlled {...args} /> }
