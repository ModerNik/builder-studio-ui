import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Trash2Icon } from 'lucide-react'
import { Button } from '../../src/primitives/button'
import { VisuallyHidden } from '../../src/primitives/visually-hidden'
import { Guidance } from '../specimen'

const meta: Meta = { title: 'Display/Visually hidden' }
export default meta

function VisuallyHiddenSection(): ReactElement {
  return (
    <div className="flex flex-col gap-4">
      <Button variant="outline" className="self-start">
        <Trash2Icon />
        Delete
        <VisuallyHidden> version 13 of watchtower</VisuallyHidden>
      </Button>
      <Guidance>
        Adds words for screen readers only: here the button reads “Delete version 13 of watchtower”.
        Use it for dialog titles the design does not show and for context a sighted user gets from
        layout.
      </Guidance>
    </div>
  )
}

export const Overview: StoryObj = { render: () => <VisuallyHiddenSection /> }
