import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"
import { BenefitLimitField, type LimitValue } from "./benefit-limit-field"

const meta: Meta<typeof BenefitLimitField> = {
  title: "Components/BenefitLimitField",
  component: BenefitLimitField,
}
export default meta
type Story = StoryObj<typeof BenefitLimitField>

function Demo({ initial }: { initial: LimitValue }) {
  const [v, setV] = React.useState<LimitValue>(initial)
  return <div className="max-w-md"><BenefitLimitField value={v} onChange={setV} /></div>
}

export const Dollars: Story = { render: () => <Demo initial={{ unit: "dollars", value: 2000 }} /> }
export const Distance: Story = { render: () => <Demo initial={{ unit: "km", value: 50 }} /> }
export const MetroRuralSplit: Story = { render: () => <Demo initial={{ unit: "km", value: null, split: true, metro: 20, rural: 50 }} /> }
export const Unlimited: Story = { render: () => <Demo initial={{ unit: "unlimited", value: null }} /> }
