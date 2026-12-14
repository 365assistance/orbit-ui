import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"
import { BuilderStepper, type StepDef } from "./builder-stepper"

const steps: StepDef[] = [
  { key: "basics", label: "Basics" },
  { key: "entitlements", label: "Entitlements" },
  { key: "pricing", label: "Pricing & fees" },
  { key: "proposal", label: "Proposal" },
  { key: "review", label: "Review & sign-off" },
]

const meta: Meta<typeof BuilderStepper> = {
  title: "Components/BuilderStepper",
  component: BuilderStepper,
}
export default meta
type Story = StoryObj<typeof BuilderStepper>

function Demo({ start }: { start: number }) {
  const [current, setCurrent] = React.useState(start)
  return <BuilderStepper steps={steps} current={current} onStep={setCurrent} />
}

export const Start: Story = { render: () => <Demo start={0} /> }
export const Midway: Story = { render: () => <Demo start={2} /> }
export const LastStep: Story = { render: () => <Demo start={4} /> }
