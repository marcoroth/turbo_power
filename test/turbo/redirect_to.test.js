import { vi, describe, it, beforeEach, afterEach, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("redirect_to")

describe("redirect_to", () => {
  beforeEach(() => {
    window.TurboPowerLocation = {
      assign: vi.fn(),
    }
  })

  afterEach(() => {
    window.TurboPowerLocation = undefined
  })

  describe("turbo attribute", () => {
    it("uses Turbo by default", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url="http://localhost:8080"></turbo-stream>`)

      const expected = ["http://localhost:8080", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses Turbo if true", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url="http://localhost:8080"></turbo-stream>`)

      const expected = ["http://localhost:8080", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("doesn't use Turbo if false", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="redirect_to" url="http://localhost:8080" turbo="false"></turbo-stream>`,
      )

      assert.equal(Turbo.visit.mock.calls.length, 0)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 1)
      assert.deepEqual(TurboPowerLocation.assign.mock.calls[0], ["http://localhost:8080"])
    })
  })

  describe("turbo_action attribute", () => {
    it("uses advance by default", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url="http://localhost:8080"></turbo-stream>`)

      const expected = ["http://localhost:8080", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses replace", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="redirect_to" url="http://localhost:8080" turbo-action="replace"></turbo-stream>`,
      )

      const expected = ["http://localhost:8080", { action: "replace" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses restore", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="redirect_to" url="http://localhost:8080" turbo-action="restore"></turbo-stream>`,
      )

      const expected = ["http://localhost:8080", { action: "restore" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })
  })

  describe("url attribute", () => {
    it("uses / as fallback", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to"></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses / as fallback with url attribute without value", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses / as fallback with empty url attribute", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url=""></turbo-stream>`)

      const expected = ["/", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })

    it("uses the provided url value", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(`<turbo-stream action="redirect_to" url="/path/to/somewhere"></turbo-stream>`)

      const expected = ["/path/to/somewhere", { action: "advance" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })
  })

  describe("turbo_frame attribute", () => {
    it("renders the frame attribute", async () => {
      vi.stubGlobal("Turbo", { visit: vi.fn() })

      await executeStream(
        `<turbo-stream action="redirect_to" turbo-frame="modals" url="http://localhost:8080"></turbo-stream>`,
      )

      const expected = ["http://localhost:8080", { action: "advance", frame: "modals" }]

      assert.equal(Turbo.visit.mock.calls.length, 1)
      assert.equal(TurboPowerLocation.assign.mock.calls.length, 0)
      assert.deepEqual(Turbo.visit.mock.calls[0], expected)
    })
  })
})
