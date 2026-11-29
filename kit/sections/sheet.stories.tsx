import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Button } from '../../src/primitives/button'
import { Field } from '../../src/primitives/field'
import { Input } from '../../src/primitives/input'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '../../src/primitives/sheet'
import { Switch } from '../../src/primitives/switch'
import { Guidance, Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Overlays/Sheet' }
export default meta

const sides = ['end', 'start', 'top', 'bottom'] as const

function SheetSection(): ReactElement {
  return (
    <div className="flex flex-col gap-6">
      <Specimens>
        {sides.map((side) => (
          <Specimen key={side} label={side}>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open {side}</Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>Editor</SheetTitle>
                  <SheetDescription>On narrow windows the docks open as sheets.</SheetDescription>
                </SheetHeader>
                <Field label="Part name">
                  <Input defaultValue="roof" />
                </Field>
                <Field label="Show this part" orientation="horizontal">
                  <Switch defaultChecked />
                </Field>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button variant="outline">Close</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Specimen>
        ))}
      </Specimens>
      <Guidance>
        Start and end follow the reading direction. Side sheets are the assistant dock’s width
        (372px) and leave 48px of the window visible. Motion is a 240ms fade with 4px of travel from
        the edge.
      </Guidance>
    </div>
  )
}

export const Overview: StoryObj = { render: () => <SheetSection /> }
