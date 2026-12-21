import { vi, describe, it, assert } from "vitest"
import { fixture, html, executeStream, registerAction } from "../test_helpers"

registerAction("scroll_into_view")

describe("scroll_into_view", () => {
  describe("no options", () => {
    it("calls scrollIntoView() on element", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(`<turbo-stream action="scroll_into_view" target="element"></turbo-stream>`)

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], undefined)
    })
  })

  describe("with align-to-top option", () => {
    it("calls with true", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(
        `<turbo-stream action="scroll_into_view" target="element" align-to-top="true"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], true)
    })

    it("calls with false", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(
        `<turbo-stream action="scroll_into_view" target="element" align-to-top="false"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], false)
    })
  })

  describe("with block option", () => {
    it("calls scrollIntoView() on element", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(`<turbo-stream action="scroll_into_view" target="element" block="end"></turbo-stream>`)

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0][0], { block: "end" })
    })
  })

  describe("with inline option", () => {
    it("calls scrollIntoView() on element", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(`<turbo-stream action="scroll_into_view" target="element" inline="nearest"></turbo-stream>`)

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0][0], { inline: "nearest" })
    })
  })

  describe("with behavior option", () => {
    it("calls scrollIntoView() on element", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(`<turbo-stream action="scroll_into_view" target="element" behavior="smooth"></turbo-stream>`)

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0][0], { behavior: "smooth" })
    })
  })

  describe("with block, inline and behavior option", () => {
    it("calls scrollIntoView() on element", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(
        `<turbo-stream action="scroll_into_view" target="element" block="end" inline="nearest" behavior="smooth"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0][0], { behavior: "smooth", block: "end", inline: "nearest" })
    })
  })

  describe("with align-to-top, block, inline and behavior option", () => {
    it("uses align-to-top and ignroes remaining options", async () => {
      const element = await fixture(html`<div id="element"></div>`)
      const fake = vi.spyOn(element, "scrollIntoView").mockImplementation(() => {})

      assert.equal(fake.mock.calls.length, 0)

      await executeStream(
        `<turbo-stream action="scroll_into_view" target="element" align-to-top="false", block="end" inline="nearest" behavior="smooth"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], false)
    })
  })
})
