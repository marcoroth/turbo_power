import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("history_forward")

describe("history_forward", () => {
  it("should go forward in history", async () => {
    const fake = vi.spyOn(window.history, "forward").mockImplementation(() => {})

    assert.equal(fake.mock.calls.length, 0)

    await executeStream(`<turbo-stream action="history_forward"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.equal(fake.mock.calls[0][0], undefined)
  })
})
