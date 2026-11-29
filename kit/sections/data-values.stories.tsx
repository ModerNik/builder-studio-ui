import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { CoordinateReadout, FileRef, KeyValueList, Stat, Swatch } from '../../src/data/values'
import { Cell, Grid, Narrow, Sub } from '../composites-demo'

const meta: Meta = { title: 'Data display/Values and read-outs' }
export default meta

function DataValues(): ReactElement {
  return (
    <div>
      <Sub
        title="KeyValueList"
        note="A description list; terms and values stack when the container is narrow."
      >
        <Grid min="20rem">
          <Cell label="Picked block">
            <KeyValueList
              items={[
                {
                  label: 'Block',
                  value: 'oak_stairs',
                  mono: true
                },
                { label: 'Cell', value: '12 4 -7', mono: true, copy: '12 4 -7' },
                { label: 'Part', value: 'keep/roof' },
                { label: 'Opened at', value: 'build.py:88', mono: true }
              ]}
            />
          </Cell>
          <Cell label="Narrow: stacks">
            <Narrow width={13.75}>
              <KeyValueList
                items={[
                  { label: 'Version', value: 'stone_watchtower_v3.litematic', mono: true },
                  { label: 'Size', value: '48 × 31 × 52 blocks', mono: true },
                  { label: 'Paste at', value: '-212 64 1408', mono: true, copy: '-212 64 1408' }
                ]}
              />
            </Narrow>
          </Cell>
        </Grid>
      </Sub>
      <Sub title="Stat" note="A number and what it counts, tabular so columns of them line up.">
        <Cell label="Export results">
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <Stat label="Blocks" value={6897} />
            <Stat label="Hollowed" value={2314} detail="interior blocks removed" />
            <Stat label="Lint" value={0} unit="problems" tone="success" />
            <Stat label="Lint" value={3} unit="problems" tone="danger" />
            <Stat label="Full build" value="1m 12s" />
          </div>
        </Cell>
      </Sub>
      <Sub
        title="Swatch"
        note="A colour as a small square. An unknown colour shows a dashed outline."
      >
        <Cell label="Sizes, known and unknown">
          <div className="flex items-center gap-2">
            <Swatch color="rgb(122,121,122)" />
            <Swatch color="rgb(122,121,122)" size="md" />
            <Swatch />
            <Swatch size="md" />
          </div>
        </Cell>
      </Sub>
      <Sub
        title="CoordinateReadout"
        note="x / y / z with the axis colours; copy puts “x y z” on the clipboard in game order."
      >
        <Cell label="Paste position and a picked cell">
          <div className="flex flex-col gap-2">
            <CoordinateReadout
              label="Paste at"
              value={[-212, 64, 1408]}
              copyLabel="Copy paste position"
            />
            <CoordinateReadout label="Cell" value={[12, 4, -7]} />
          </div>
        </Cell>
      </Sub>
      <Sub
        title="FileRef"
        note="The folder truncates before the file name; copy, and Show in folder where the app can reveal it."
      >
        <Grid min="18rem">
          <Cell label="Reveal and open">
            <FileRef
              path="builds/stone_watchtower/out/stone_watchtower_v3.litematic"
              onReveal={() => undefined}
              onOpen={() => undefined}
            />
          </Cell>
          <Cell label="Narrow, Windows path">
            <Narrow width={15}>
              <FileRef
                path="C:\Users\you\AppData\Roaming\.minecraft\schematics\stone_watchtower.litematic"
                onReveal={() => undefined}
              />
            </Narrow>
          </Cell>
        </Grid>
      </Sub>
    </div>
  )
}

export const Overview: StoryObj = { render: () => <DataValues /> }
