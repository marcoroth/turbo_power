import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("turbo_visit")

describe("turbo_visit", () => {
  describe("location attribute", () => {
    it("visits the provided location", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="turbo_visit" location="/path/to/somewhere"></turbo-stream>`)

      const expected = ["/path/to/somewhere", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses / as fallback", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="turbo_visit"></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses / as fallback with empty location attribute", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="turbo_visit" location=""></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses / as fallback with location attribute without value", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="turbo_visit" location></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })
  })

  describe("turbo_action attribute", () => {
    it("uses advance by default", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="turbo_visit" location="/somewhere"></turbo-stream>`)

      assert.deepEqual(Turbo.visit.mock.calls[0], ["/somewhere", { action: "advance" }])
    })

    it("uses replace", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="turbo_visit" location="/somewhere" turbo-action="replace"></turbo-stream>`,
      )

      assert.deepEqual(Turbo.visit.mock.calls[0], ["/somewhere", { action: "replace" }])
    })

    it("uses restore", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="turbo_visit" location="/somewhere" turbo-action="restore"></turbo-stream>`,
      )

      assert.deepEqual(Turbo.visit.mock.calls[0], ["/somewhere", { action: "restore" }])
    })
  })

  describe("turbo_frame attribute", () => {
    it("passes the frame option", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="turbo_visit" location="/somewhere" turbo-frame="modals"></turbo-stream>`,
      )

      assert.deepEqual(Turbo.visit.mock.calls[0], ["/somewhere", { action: "advance", frame: "modals" }])
    })
  })
})
