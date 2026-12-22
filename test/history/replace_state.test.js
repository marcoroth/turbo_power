import { vi, describe, it, assert } from "vitest"
import * as Turbo from "@hotwired/turbo"
import { executeStream, registerAction } from "../test_helpers"

registerAction("replace_state")

describe("replace_state", () => {
  it("replaces the current entry in Turbo's history", async () => {
    const fake = vi.spyOn(Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="replace_state" url="${window.location.origin}/replaced"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.instanceOf(fake.mock.calls[0][0], URL)
    assert.equal(fake.mock.calls[0][0].href, `${window.location.origin}/replaced`)
  })

  it("resolves a relative url against the document base", async () => {
    const fake = vi.spyOn(Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="replace_state" url="/relative"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.instanceOf(fake.mock.calls[0][0], URL)
    assert.equal(fake.mock.calls[0][0].href, `${window.location.origin}/relative`)
  })

  it("does nothing when url is missing", async () => {
    const fake = vi.spyOn(Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="replace_state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })

  it("does nothing when url is empty", async () => {
    const fake = vi.spyOn(Turbo.session.history, "replace").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="replace_state" url=""></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })
})
