import { describe, it, assert } from "vitest"
import { Utils } from "../../src"
const { tokenize } = Utils

describe("utils.tokenize", () => {
  describe("null", () => {
    it("returns empty array", () => {
      assert.deepEqual(tokenize(null), [])
    })
  })

  describe("empty string", () => {
    it("returns empty array", () => {
      assert.deepEqual(tokenize(""), [])
    })
  })

  describe("string with no space", () => {
    it("returns tokenized array", () => {
      assert.deepEqual(tokenize("some"), ["some"])
    })
  })

  describe("simple string", () => {
    it("returns tokenized array", () => {
      assert.deepEqual(tokenize("some thing"), ["some", "thing"])
    })
  })

  describe("string with muliple spaces space", () => {
    it("returns tokenized array without empty entries", () => {
      assert.deepEqual(tokenize("some        thing      and     another"), ["some", "thing", "and", "another"])
    })
  })

  describe("string with special characters", () => {
    it("returns tokenized array", () => {
      assert.deepEqual(tokenize("a_lot of-words with special--chars mixed__in"), [
        "a_lot",
        "of-words",
        "with",
        "special--chars",
        "mixed__in",
      ])
    })
  })
})
