import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("set_cookie")

function documentCookieFake() {
  return vi.spyOn(document, "cookie", "set").mockImplementation(() => {})
}

describe("set_cookie", () => {
  it("should set the cookie", async () => {
    const fake = documentCookieFake()

    await executeStream(
      `<turbo-stream
        action="set_cookie"
        cookie="foo=bar"></turbo-stream>`,
    )

    assert.equal(fake.mock.calls[0][0], "foo=bar")
    assert.equal(fake.mock.calls.length, 1)
  })

  it("should set the cookie even with invalid values", async () => {
    const fake = documentCookieFake()

    await executeStream(
      `<turbo-stream
        action="set_cookie"
        cookie="foo=bar; whatever;"></turbo-stream>`,
    )

    assert.equal(fake.mock.calls[0][0], "foo=bar; whatever;")
    assert.equal(fake.mock.calls.length, 1)
  })
})
