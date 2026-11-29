import type { Preview } from '@storybook/react-vite'
import { TooltipProvider } from '../src/primitives/tooltip'
import './preview.css'

// The theme is the dark class on <html> and touch density is data-density on <html>, as in a product
const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'dark', title: 'Dark' },
          { value: 'light', title: 'Light' }
        ],
        dynamicTitle: true
      }
    },
    density: {
      description: 'Density',
      toolbar: {
        title: 'Density',
        icon: 'grow',
        items: [
          { value: 'auto', title: 'Compact' },
          { value: 'touch', title: 'Touch' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: { theme: 'dark', density: 'auto' },
  decorators: [
    (Story, { globals }) => {
      const root = document.documentElement
      root.classList.toggle('dark', globals.theme !== 'light')
      if (globals.density === 'touch') root.dataset.density = 'touch'
      else delete root.dataset.density
      return (
        <TooltipProvider>
          <Story />
        </TooltipProvider>
      )
    }
  ],
  parameters: {
    layout: 'padded',
    // the page background is the theme's, so Storybook's own backgrounds stay off
    backgrounds: { disable: true },
    // report accessibility violations in the a11y panel and in test runs without failing them yet
    a11y: { test: 'todo' }
  }
}

export default preview
