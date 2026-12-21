import { vi, describe, it, assert } from "vitest"
import { html, fixture, executeStream, registerAction } from "../test_helpers"

registerAction("toggle_attribute")

describe("toggle_attribute", () => {
  describe("warnings", () => {
    it("should do nothing and print warning if attribute is empty", async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "attribute" provided for Turbo Streams operation "toggle_attribute"'

      await fixture('<div id="element"></div>')

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="toggle_attribute" attribute="" target="element"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })

    it('should do nothing and print warning if "attribute" attribute is missing', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "attribute" provided for Turbo Streams operation "toggle_attribute"'

      await fixture('<div id="element"></div>')

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="toggle_attribute" target="element" ></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })
  })

  describe("target", () => {
    it("adds the attribute if not present", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      assert.isFalse(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" target="element"></turbo-stream>',
      )
      assert.isTrue(element.hasAttribute("my-attribute"))
    })

    it("removes attribute if present", async () => {
      const element = await fixture(html`<div id="element" my-attribute></div>`)
      assert.isTrue(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" target="element"></turbo-stream>',
      )
      assert.isFalse(element.hasAttribute("my-attribute"))
    })

    it("should add attribute if force=true and attribute not present", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      assert.isFalse(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="true" target="element"></turbo-stream>',
      )
      assert.isTrue(element.hasAttribute("my-attribute"))
    })

    it("should keep attribute if force=true", async () => {
      const element = await fixture(html`<div id="element" my-attribute></div>`)
      assert.isTrue(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="true" target="element"></turbo-stream>',
      )
      assert.isTrue(element.hasAttribute("my-attribute"))
    })

    it("should remove attribute if force=false and attribute present", async () => {
      const element = await fixture(html`<div id="element" my-attribute></div>`)
      assert.isTrue(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="false" target="element"></turbo-stream>',
      )
      assert.isFalse(element.hasAttribute("my-attribute"))
    })

    it("should not add attribute if force=false and attribute not present", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      assert.isFalse(element.hasAttribute("my-attribute"))
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="false" target="element"></turbo-stream>',
      )
      assert.isFalse(element.hasAttribute("my-attribute"))
    })
  })

  describe("targets", () => {
    it("adds the attribute if not present", async () => {
      const container = await fixture(html`
        <div>
          <div id="element1"></div>
          <div id="element2"></div>
          <div id="element3"></div>
        </div>
      `)
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" targets="div > div"></turbo-stream>',
      )
      const elements = container.querySelectorAll("div")
      elements.forEach((element) => {
        assert.isTrue(element.hasAttribute("my-attribute"))
      })
    })

    it("removes attribute if present", async () => {
      const container = await fixture(html`
        <div>
          <div id="element1" my-attribute></div>
          <div id="element2" my-attribute></div>
          <div id="element3" my-attribute></div>
        </div>
      `)
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" targets="div > div"></turbo-stream>',
      )
      const elements = container.querySelectorAll("div")
      elements.forEach((element) => {
        assert.isFalse(element.hasAttribute("my-attribute"))
      })
    })

    it("should act as add attribute if force=true", async () => {
      const container = await fixture(html`
        <div>
          <div id="element1"></div>
          <div id="element2" my-attribute></div>
          <div id="element3"></div>
        </div>
      `)
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="true" targets="div > div"></turbo-stream>',
      )
      const elements = container.querySelectorAll("div")
      elements.forEach((element) => {
        assert.isTrue(element.hasAttribute("my-attribute"))
      })
    })

    it("should act as remove attribute if force=false", async () => {
      const container = await fixture(html`
        <div>
          <div id="element1"></div>
          <div id="element2" my-attribute></div>
          <div id="element3" my-attribute></div>
        </div>
      `)
      await executeStream(
        '<turbo-stream action="toggle_attribute" attribute="my-attribute" force="false" targets="div > div"></turbo-stream>',
      )
      const elements = container.querySelectorAll("div")
      elements.forEach((element) => {
        assert.isFalse(element.hasAttribute("my-attribute"))
      })
    })
  })
})
