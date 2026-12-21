import { vi, describe, it, assert } from "vitest"
import { fixture, executeStream, registerAction } from "../test_helpers"

registerAction("toggle_css_class")

describe("toggle_css_class", () => {
  describe("warnings", () => {
    it("should do nothing and print warning if no classes were provided", async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "classes" provided for Turbo Streams operation "toggle_css_class"'

      await fixture('<div id="element"></div>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="toggle_css_class" classes="" target="element"></turbo-stream>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })

    it('should do nothing and print warning if "classes" attribute is missing', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "classes" provided for Turbo Streams operation "toggle_css_class"'

      await fixture('<div id="element"></div>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="toggle_css_class" target="element"></turbo-stream>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })
  })

  describe("target", () => {
    it("should toggle one css class", async () => {
      await fixture('<div id="element"></div>')
      assert.equal(document.querySelector("#element").getAttribute("class"), null)

      await executeStream('<turbo-stream action="toggle_css_class" classes="one" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "")
    })

    it("should toggle one css class with existing class", async () => {
      await fixture('<div id="element" class="one"></div>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one")
    })

    it("should toggle multiple css classes", async () => {
      await fixture('<div id="element"></div>')
      assert.equal(document.querySelector("#element").getAttribute("class"), null)

      await executeStream('<turbo-stream action="toggle_css_class" classes="one two" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one two")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one two" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "")
    })

    it("should toggle multiple css classes with existing class", async () => {
      await fixture('<div id="element" class="one"></div>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one two" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "two")

      await executeStream('<turbo-stream action="toggle_css_class" classes="one two" target="element"></turbo-stream>')
      assert.equal(document.querySelector("#element").getAttribute("class"), "one")
    })
  })
})
