import { describe, expect, test } from 'vitest'
import { merge } from '.'

describe("merge", () => {
  test("normal", () => {
    const input = merge([1, 4], [2, 3], [6, 5])
    expect(input).toEqual([1, 2, 3, 4, 5, 6])
  })

  test("repeated number", () => {
    const input = merge([1, 3], [3, 4], [5, 3, 1])
    expect(input).toEqual([1, 1, 3, 3, 3, 4, 5])
  })

  test("collection empty", () => {
    const input = merge([], [2, 4], [5, 3, 1])
    expect(input).toEqual([1, 2, 3, 4, 5])
  })

  test("many values", () => {
    const input = merge(
      [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44],
      [1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49],
      [48, 42, 35, 31, 27, 23, 19, 15, 11, 7, 3, 0]
    )
    expect(input).toEqual([0, 0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16, 17, 19, 20, 21, 23, 24, 25, 27, 28, 29, 31, 32, 33, 35, 36, 37, 40, 41, 42, 44, 45, 48, 49])
  })

  test("all collections empty", () => {
    expect(merge([], [], [])).toEqual([])
  })

  test("second collection empty", () => {
    expect(merge([0, 2], [], [5, 3, 1])).toEqual([0, 1, 2, 3, 5])
  })

  test("third collection empty", () => {
    expect(merge([0, 2], [1, 3], [])).toEqual([0, 1, 2, 3])
  })
})
