import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_progress_bar_hide")

describe("turbo_progress_bar_hide", () => {
  it("defaults to 0", async () => {
    const progressBar = { hide: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_hide"></turbo-stream>`)

    assert.equal(progressBar.hide.mock.calls.length, 1)
    assert.deepEqual(progressBar.hide.mock.calls[0], [])
  })
})
