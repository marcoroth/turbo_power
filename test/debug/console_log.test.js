import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("console_log")

describe("console_log", () => {
  describe("no `log` level", () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "log").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" message="Message"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Message")
    })
  })

  describe('with level="log"', () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "log").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" level="log" message="Message"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Message")
    })
  })

  describe('with level="warn"', () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" level="warn" message="Warning"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Warning")
    })
  })

  describe('with level="info"', () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "info").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" level="info" message="Information"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Information")
    })
  })

  describe('with level="debug"', () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "debug").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" level="debug" message="Debug"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Debug")
    })
  })

  describe('with level="error"', () => {
    it("should log message", async () => {
      const fake = vi.spyOn(console, "error").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="console_log" level="error" message="Error"></turbo-stream>`)

      assert.equal(fake.mock.calls[0][0], "Error")
    })
  })
})
