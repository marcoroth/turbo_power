import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("history_back")

describe("history_back", () => {
  it("should go back in history", async () => {
    const fake = vi.spyOn(window.history, "back").mockImplementation(() => {})

    assert.equal(fake.mock.calls.length, 0)

    await executeStream(`<turbo-stream action="history_back"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.equal(fake.mock.calls[0][0], undefined)
  })
})
