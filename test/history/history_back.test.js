import { describe, it, afterEach, assert } from "vitest"
import sinon from "sinon"
import { executeStream, registerAction } from "../test_helpers"

registerAction("history_back")

describe("history_back", () => {
  afterEach(() => {
    sinon.restore()
  })

  it("should go back in history", async () => {
    const fake = sinon.replace(window.history, "back", sinon.fake())

    assert.equal(fake.callCount, 0)

    await executeStream(`<turbo-stream action="history_back"></turbo-stream>`)

    assert.equal(fake.callCount, 1)
    assert.equal(fake.firstArg, undefined)
  })
})
