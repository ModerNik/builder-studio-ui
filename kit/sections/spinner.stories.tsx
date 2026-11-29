import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Spinner } from '../../src/primitives/spinner'
import { Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Display/Spinner' }
export default meta

function SpinnerSection(): ReactElement {
  return (
    <Specimens>
      <Specimen label="default 16px">
        <Spinner />
      </Specimen>
      <Specimen label="muted, 12px">
        <Spinner className="size-3 text-fg-muted" />
      </Specimen>
      <Specimen label="accent, 24px">
        <Spinner className="size-6 text-accent-text" />
      </Specimen>
      <Specimen label="with text">
        <span className="flex items-center gap-2 text-sm text-fg-secondary">
          <Spinner label="Installing" />
          Installing the engine…
        </span>
      </Specimen>
    </Specimens>
  )
}

export const Overview: StoryObj = { render: () => <SpinnerSection /> }
