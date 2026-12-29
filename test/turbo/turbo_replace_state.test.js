import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_replace_state")

describe("turbo_replace_state", () => {
  it("replaces the current entry in Turbo's history", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(
      `<turbo-stream action="turbo_replace_state" url="${window.location.origin}/new-state"></turbo-stream>`,
    )

    assert.equal(fake.mock.calls.length, 1)
    assert.deepEqual(fake.mock.calls[0], [new URL("/new-state", window.location.origin)])
  })

  it("resolves a relative url against the document base", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_replace_state" url="/relative"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.equal(fake.mock.calls[0][0].href, new URL("/relative", document.baseURI).href)
  })

  it("stores the state Turbo needs to restore the page", async () => {
    const fake = vi.spyOn(window.history, "replaceState").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_replace_state" url="/new-state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.isString(fake.mock.calls[0][0].turbo.restorationIdentifier)
    assert.equal(fake.mock.calls[0][2], new URL("/new-state", document.baseURI).href)
  })

  it("does nothing when url is missing", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_replace_state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })

  it("does nothing when url is empty", async () => {
    const fake = vi.spyOn(window.Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="turbo_replace_state" url=""></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })
})
