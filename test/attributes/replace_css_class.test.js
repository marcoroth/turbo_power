import { vi, describe, it, assert } from "vitest"
import { fixture, executeStream, registerAction } from "../test_helpers"

registerAction("replace_css_class")

describe("replace_css_class", () => {
  describe("warnings", () => {
    it('should do nothing and print warning if no "from" were provided', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})

      await fixture('<div id="element"></div>')

      const expectedWarning =
        '[TurboPower] no "from" or "to" class provided for Turbo Streams operation "replace_css_class"'

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="replace_css_class" target="element"></turbo-stream>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })

    it('should do nothing and print warning if "from" attribute is missing', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning =
        '[TurboPower] no "from" or "to" class provided for Turbo Streams operation "replace_css_class"'

      await fixture('<div id="element"></div>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="replace_css_class" target="element"></turbo-stream>')

      assert.equal(document.querySelector("#element").getAttribute("class"), null)
      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })

    it('should do nothing if "from" attribute is not present on element', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})

      const element = await fixture('<div id="element" class=""></div>')

      assert.equal(element.getAttribute("class"), "")
      assert.equal(fake.mock.calls.length, 0)

      await executeStream(
        '<turbo-stream action="replace_css_class" target="element" from="one" to="two"></turbo-stream>',
      )

      assert.equal(element.getAttribute("class"), "")
      assert.equal(fake.mock.calls.length, 1)
      assert.equal(
        fake.mock.calls[0][0],
        `[TurboPower] The "one" CSS class provided in the "from" attribute for the "replace_css_class" action was not found on the target element. No replacements made.`,
      )
      assert.equal(fake.mock.lastCall.at(-1), element)
    })
  })

  describe("target", () => {
    it("should replace the css class", async () => {
      const element = await fixture('<div id="element" class="background-blue"></div>')

      assert.equal(element.getAttribute("class"), "background-blue")

      await executeStream(
        '<turbo-stream action="replace_css_class" from="background-blue" to="background-red" target="element"></turbo-stream>',
      )

      assert.equal(element.getAttribute("class"), "background-red")
    })
  })

  describe("targets", () => {
    it("should replace the css class", async () => {
      await fixture(`
        <div id="one" class="background-blue"></div>
        <div id="two" class="background-blue"></div>
        <div id="three" class="background-blue"></div>
      `)

      assert.equal(document.querySelector("#one").getAttribute("class"), "background-blue")
      assert.equal(document.querySelector("#two").getAttribute("class"), "background-blue")
      assert.equal(document.querySelector("#three").getAttribute("class"), "background-blue")

      await executeStream(
        '<turbo-stream action="replace_css_class" from="background-blue" to="background-red" targets="#one, #two, #three"></turbo-stream>',
      )

      assert.equal(document.querySelector("#one").getAttribute("class"), "background-red")
      assert.equal(document.querySelector("#two").getAttribute("class"), "background-red")
      assert.equal(document.querySelector("#three").getAttribute("class"), "background-red")
    })
  })
})
