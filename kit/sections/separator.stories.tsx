import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Separator } from '../../src/primitives/separator'
import { Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Display/Separator' }
export default meta

function SeparatorSection(): ReactElement {
  return (
    <Specimens>
      <Specimen label="horizontal" className="w-64">
        <div className="flex w-full flex-col gap-2">
          <span>Blocks</span>
          <Separator />
          <span>Parts</span>
        </div>
      </Specimen>
      <Specimen label="vertical">
        <div className="flex h-5 items-center gap-3 text-sm">
          <span>1,204 blocks</span>
          <Separator orientation="vertical" />
          <span>32 × 48 × 32</span>
          <Separator orientation="vertical" />
          <span>v14</span>
        </div>
      </Specimen>
    </Specimens>
  )
}

export const Overview: StoryObj = { render: () => <SeparatorSection /> }
