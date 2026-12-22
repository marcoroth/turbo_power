import { describe, it, afterEach, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("set_beforeunload")
registerAction("clear_beforeunload")

function dispatchBeforeUnload() {
  const event = new Event("beforeunload", { cancelable: true })
  window.dispatchEvent(event)
  return event
}

describe("beforeunload", () => {
  afterEach(async () => {
    // always disarm so an armed guard never leaks into other tests
    await executeStream('<turbo-stream action="clear_beforeunload"></turbo-stream>')
  })

  describe("set_beforeunload", () => {
    it("arms the beforeunload guard", async () => {
      await executeStream('<turbo-stream action="set_beforeunload"></turbo-stream>')

      const event = dispatchBeforeUnload()

      assert.isTrue(event.defaultPrevented)
    })
  })

  describe("clear_beforeunload", () => {
    it("disarms the beforeunload guard", async () => {
      await executeStream('<turbo-stream action="set_beforeunload"></turbo-stream>')
      await executeStream('<turbo-stream action="clear_beforeunload"></turbo-stream>')

      const event = dispatchBeforeUnload()

      assert.isFalse(event.defaultPrevented)
    })

    it("fully removes the guard even after repeated set_beforeunload", async () => {
      await executeStream('<turbo-stream action="set_beforeunload"></turbo-stream>')
      await executeStream('<turbo-stream action="set_beforeunload"></turbo-stream>')
      await executeStream('<turbo-stream action="clear_beforeunload"></turbo-stream>')

      const event = dispatchBeforeUnload()

      assert.isFalse(event.defaultPrevented)
    })
  })
})
