import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { DatePicker } from './date-picker'

const meta = {
  title: 'Primitives/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Day: Story = {
  name: 'DatePicker (day)',
  render: () => {
    const [value, setValue] = useState('2026-12-11')
    return (
      <div style={{ maxWidth: 240 }}>
        <DatePicker value={value} onChange={setValue} granularity="day" />
        <p style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>value: {value || '(none)'}</p>
      </div>
    )
  },
}

export const Month: Story = {
  name: 'DatePicker (month)',
  render: () => {
    const [value, setValue] = useState('2026-10')
    return (
      <div style={{ maxWidth: 240 }}>
        <DatePicker value={value} onChange={setValue} granularity="month" placeholder="Billing period" />
        <p style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>value: {value || '(none)'}</p>
      </div>
    )
  },
}

export const Empty: Story = {
  name: 'DatePicker (empty)',
  render: () => {
    const [value, setValue] = useState('')
    return (
      <div style={{ maxWidth: 240 }}>
        <DatePicker value={value} onChange={setValue} />
      </div>
    )
  },
}
