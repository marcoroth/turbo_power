import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_history_push")

describe("turbo_history_push", () => {
  it("pushes the url onto Turbo's history", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(
      `<turbo-stream action="turbo_history_push" url="${window.location.origin}/new-state"></turbo-stream>`,
    )

    assert.equal(fake.mock.calls.length, 1)
    assert.deepEqual(fake.mock.calls[0], [new URL("/new-state", window.location.origin)])
  })

  it("resolves a relative url against the document base", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_history_push" url="/relative"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.equal(fake.mock.calls[0][0].href, new URL("/relative", document.baseURI).href)
  })

  it("stores the state Turbo needs to restore the page", async () => {
    const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_history_push" url="/new-state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.isString(fake.mock.calls[0][0].turbo.restorationIdentifier)
    assert.equal(fake.mock.calls[0][2], new URL("/new-state", document.baseURI).href)
  })

  it("does nothing when url is missing", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_history_push"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })

  it("does nothing when url is empty", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_history_push" url=""></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })
})
