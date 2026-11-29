import { describe, expect, it } from 'vitest'
import { fitCount, fitLeadingWithKept } from './layout.js'

describe('fitCount', () => {
  it('fits everything when there is room, without a More button', () => {
    expect(fitCount([100, 100, 100], 316, 8, 60)).toBe(3)
  })
  it('keeps room for More when items overflow', () => {
    // 100 + 8 + 100 + 8 + 60 = 276 fits two; a third needs 384
    expect(fitCount([100, 100, 100], 300, 8, 60)).toBe(2)
  })
  it('reserves pinned space and can fit nothing', () => {
    expect(fitCount([100, 100], 200, 8, 60, 120)).toBe(0)
  })
  it('reduces leading items when a wider kept item swaps into the last slot', () => {
    // 110 + 4 + 80 + 4 + 102 + 4 + 92 = 396: fits 2 leading items at 400px, only 1 at 385px
    expect(fitLeadingWithKept([110, 80, 90], 400, 4, 92, 102)).toBe(2)
    expect(fitLeadingWithKept([110, 80, 90], 385, 4, 92, 102)).toBe(1)
    expect(fitLeadingWithKept([110, 80, 90], 180, 4, 92, 102)).toBe(0)
  })
})
