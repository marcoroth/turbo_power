import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("push_state")

describe("push_state", () => {
  describe("all attributes", () => {
    it("should push item to history object", async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream(
        `<turbo-stream action="push_state" url="${window.location.origin}/new-state" state="state" title="title"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["state", "title", `${window.location.origin}/new-state`])
    })
  })

  describe("title attribute", () => {
    it('should push item to history object with missing "title" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream(
        `<turbo-stream action="push_state" url="${window.location.origin}/new-state" state="state"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["state", "", `${window.location.origin}/new-state`])
    })

    it('should push item to history object with missing empty "title" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream(
        `<turbo-stream action="push_state" url="${window.location.origin}/new-state" state="state" title=""></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["state", "", `${window.location.origin}/new-state`])
    })
  })

  describe("state attribute", () => {
    it('should push item to history object with missing "state" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream(
        `<turbo-stream action="push_state" url="${window.location.origin}/new-state" title="title"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], [null, "title", `${window.location.origin}/new-state`])
    })

    it('should push item to history object with missing empty "state" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream(
        `<turbo-stream action="push_state" url="${window.location.origin}/new-state" state="" title="title"></turbo-stream>`,
      )

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["", "title", `${window.location.origin}/new-state`])
    })
  })

  describe("url attribute", () => {
    it('should push item to history object with missing "url" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream('<turbo-stream action="push_state" title="title" state="state"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["state", "title", null])
    })

    it('should push item to history object with missing empty "url" attribute', async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream('<turbo-stream action="push_state" url="" state="state" title="title"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["state", "title", ""])
    })
  })

  describe("no attributes", () => {
    it("should push item to history object with no attributes", async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream('<turbo-stream action="push_state"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], [null, "", null])
    })

    it("should push item to history object with empty attributes", async () => {
      const fake = vi.spyOn(window.history, "pushState").mockImplementation(() => {})

      await executeStream('<turbo-stream action="push_state" url="" state="" title=""></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.deepEqual(fake.mock.calls[0], ["", "", ""])
    })
  })
})
