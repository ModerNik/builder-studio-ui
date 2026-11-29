import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Kbd, Shortcut, ShortcutHint } from '../../src/primitives/kbd'
import { Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Display/Kbd and shortcut' }
export default meta

function KbdSection(): ReactElement {
  return (
    <Specimens>
      <Specimen label="key">
        <Kbd>Esc</Kbd>
      </Specimen>
      <Specimen label="combination">
        <Shortcut keys="Ctrl+Shift+P" />
      </Specimen>
      <Specimen label="plus key">
        <Shortcut keys="Ctrl++" />
      </Specimen>
      <Specimen label="hint">
        <ShortcutHint keys="Ctrl+K">Open the palette</ShortcutHint>
      </Specimen>
      <Specimen label="in text">
        <p className="text-fg-secondary">
          Press <Kbd>[</Kbd> or <Kbd>]</Kbd> to move the clip height one layer.
        </p>
      </Specimen>
    </Specimens>
  )
}

export const Overview: StoryObj = { render: () => <KbdSection /> }
