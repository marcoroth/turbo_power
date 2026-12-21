import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_progress_bar_show")

describe("turbo_progress_bar_show", () => {
  it("defaults to 0", async () => {
    const progressBar = { show: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_show"></turbo-stream>`)

    assert.equal(progressBar.show.mock.calls.length, 1)
    assert.deepEqual(progressBar.show.mock.calls[0], [])
  })
})
