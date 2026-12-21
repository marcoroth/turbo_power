import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("invoke")

describe("invoke", () => {
  it("show deprecation warning", async () => {
    const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
    const expectedWarning =
      "[TurboPower] The `invoke` Turbo Stream Action was removed from TurboPower. If you'd like to continue using this action please use the successor library instead. Read more here: https://github.com/hopsoft/turbo_boost-streams"

    assert.equal(fake.mock.calls.length, 0)

    await executeStream('<turbo-stream action="invoke"></turbo-stream>')

    assert.equal(fake.mock.calls.length, 1)
    assert.equal(fake.mock.calls[0][0], expectedWarning)
  })
})
