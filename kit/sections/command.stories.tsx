import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactElement } from 'react'
import { BoxIcon, FileTextIcon, PlayIcon, SettingsIcon, SunMoonIcon } from 'lucide-react'
import { Button } from '../../src/primitives/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut
} from '../../src/primitives/command'
import { ShortcutHint } from '../../src/primitives/kbd'
import { Guidance, Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Overlays/Command palette' }
export default meta

function Items(): ReactElement {
  return (
    <>
      <CommandEmpty>No command matches</CommandEmpty>
      <CommandGroup heading="Builds">
        <CommandItem>
          <BoxIcon />
          watchtower
        </CommandItem>
        <CommandItem>
          <BoxIcon />
          harbour_crane
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Actions">
        <CommandItem>
          <PlayIcon />
          Generate draft
          <CommandShortcut>Ctrl+Enter</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <SunMoonIcon />
          Toggle theme
        </CommandItem>
        <CommandItem>
          <SettingsIcon />
          Open settings
          <CommandShortcut>Ctrl+,</CommandShortcut>
        </CommandItem>
        <CommandItem disabled>
          <FileTextIcon />
          Export (no draft yet)
        </CommandItem>
      </CommandGroup>
    </>
  )
}

function CommandSection(): ReactElement {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col gap-6">
      <Specimens>
        <Specimen label="palette dialog">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setOpen(true)}>
              Open palette
            </Button>
            <ShortcutHint keys="Ctrl+K">or press</ShortcutHint>
          </div>
          <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or a build name" />
            <CommandList>
              <Items />
            </CommandList>
          </CommandDialog>
        </Specimen>
        <Specimen label="inline" className="w-80">
          <Command className="border border-border-default">
            <CommandInput placeholder="Filter" />
            <CommandList>
              <Items />
            </CommandList>
          </Command>
        </Specimen>
        <Specimen label="loading" className="w-80">
          <Command className="border border-border-default">
            <CommandInput placeholder="Searching docs" loading />
            <CommandList aria-busy>
              <CommandEmpty>Searching…</CommandEmpty>
            </CommandList>
          </Command>
        </Specimen>
      </Specimens>
      <Guidance>
        The app’s palette opens with Ctrl+K (the Shell owns that binding). Arrow keys move, Enter
        runs, Esc closes and returns focus.
      </Guidance>
    </div>
  )
}

export const Overview: StoryObj = { render: () => <CommandSection /> }
