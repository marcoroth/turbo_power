import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_progress_bar_set_value")

describe("turbo_progress_bar_set_value", () => {
  it("defaults to 0", async () => {
    const progressBar = { setValue: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_set_value"></turbo-stream>`)

    assert.equal(progressBar.setValue.mock.calls.length, 1)
    assert.deepEqual(progressBar.setValue.mock.calls[0], [0])
  })

  it("works with zero value", async () => {
    const progressBar = { setValue: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_set_value" value="0"></turbo-stream>`)

    assert.equal(progressBar.setValue.mock.calls.length, 1)
    assert.deepEqual(progressBar.setValue.mock.calls[0], [0])
  })

  it("works with integer values", async () => {
    const progressBar = { setValue: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_set_value" value="100"></turbo-stream>`)

    assert.equal(progressBar.setValue.mock.calls.length, 1)
    assert.deepEqual(progressBar.setValue.mock.calls[0], [100])
  })

  it("works with float values", async () => {
    const progressBar = { setValue: vi.fn() }
    vi.stubGlobal("Turbo", { navigator: { adapter: { progressBar } } })

    await executeStream(`<turbo-stream action="turbo_progress_bar_set_value" value="0.5"></turbo-stream>`)

    assert.equal(progressBar.setValue.mock.calls.length, 1)
    assert.deepEqual(progressBar.setValue.mock.calls[0], [0.5])
  })
})
