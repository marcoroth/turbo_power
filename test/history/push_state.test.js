import { vi, describe, it, assert } from "vitest"
import * as Turbo from "@hotwired/turbo"
import { executeStream, registerAction } from "../test_helpers"

registerAction("push_state")

describe("push_state", () => {
  it("pushes the url onto Turbo's history", async () => {
    const fake = vi.spyOn(Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="push_state" url="${window.location.origin}/new-state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.instanceOf(fake.mock.calls[0][0], URL)
    assert.equal(fake.mock.calls[0][0].href, `${window.location.origin}/new-state`)
  })

  it("resolves a relative url against the document base", async () => {
    const fake = vi.spyOn(Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="push_state" url="/relative"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 1)
    assert.instanceOf(fake.mock.calls[0][0], URL)
    assert.equal(fake.mock.calls[0][0].href, `${window.location.origin}/relative`)
  })

  it("ignores the legacy state and title attributes", async () => {
    const fake = vi.spyOn(Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(
      `<turbo-stream action="push_state" url="${window.location.origin}/x" state="ignored" title="ignored"></turbo-stream>`,
    )

    assert.equal(fake.mock.calls.length, 1)
    assert.instanceOf(fake.mock.calls[0][0], URL)
    assert.equal(fake.mock.calls[0][0].href, `${window.location.origin}/x`)
    assert.equal(fake.mock.calls[0].length, 1)
  })

  it("does nothing when url is missing", async () => {
    const fake = vi.spyOn(Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="push_state"></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })

  it("does nothing when url is empty", async () => {
    const fake = vi.spyOn(Turbo.session.history, "push").mockImplementation(() => {})

    await executeStream(`<turbo-stream action="push_state" url=""></turbo-stream>`)

    assert.equal(fake.mock.calls.length, 0)
  })
})
