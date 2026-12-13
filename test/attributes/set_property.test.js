import { vi, describe, it, assert } from "vitest"
import { fixture, executeStream, registerAction } from "../test_helpers"

registerAction("set_property")

describe("set_property", () => {
  describe("errors", () => {
    it('should do nothing and print warning if "name" attribute is empty', async () => {
      const fake = vi.spyOn(console, "error").mockImplementation(() => {})
      const expectedError = '[TurboPower] no "name" provided for Turbo Streams operation "set_property"'

      await fixture('<div id="element"></div>')

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="set_property" name="" target="element" value=""></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedError)
    })

    it('should do nothing and print warning if "name" attribute is missing', async () => {
      const fake = vi.spyOn(console, "error").mockImplementation(() => {})
      const expectedError = '[TurboPower] no "name" provided for Turbo Streams operation "set_property"'

      await fixture('<div id="element"></div>')

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="set_property" target="element"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedError)
    })
  })

  describe("application", () => {
    it("should check a checkbox and then uncheck it", async () => {
      await fixture('<input id="element" type="checkbox" />')

      assert.equal(document.querySelector("#element").checked, false)

      await executeStream(
        '<turbo-stream action="set_property" target="element" name="checked" value="true"></turbo-stream>',
      )

      assert.equal(document.querySelector("#element").checked, true)

      await executeStream(
        '<turbo-stream action="set_property" target="element" name="checked" value="false"></turbo-stream>',
      )

      assert.equal(document.querySelector("#element").checked, false)
    })

    it("should set the title and then blank it out", async () => {
      await fixture('<a id="element" href="">link</a>')

      assert.equal(document.querySelector("#element").title, "")

      const value = "test title for an A tag"
      await executeStream(
        `<turbo-stream action="set_property" target="element" name="title" value="${value}"></turbo-stream>`,
      )

      assert.equal(document.querySelector("#element").title, value)

      await executeStream('<turbo-stream action="set_property" target="element" name="title" value=""></turbo-stream>')

      assert.equal(document.querySelector("#element").title, "")
    })
  })
})
