import { describe, it, afterEach, assert } from "vitest"
import sinon from "sinon"
import { executeStream, registerAction } from "../test_helpers"

registerAction("console_log")

describe("console_log", () => {
  afterEach(() => {
    sinon.restore()
  })

  describe("no `log` level", () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "log", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" message="Message"></turbo-stream>`)

      assert.equal(fake.firstArg, "Message")
    })
  })

  describe('with level="log"', () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "log", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" level="log" message="Message"></turbo-stream>`)

      assert.equal(fake.firstArg, "Message")
    })
  })

  describe('with level="warn"', () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "warn", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" level="warn" message="Warning"></turbo-stream>`)

      assert.equal(fake.firstArg, "Warning")
    })
  })

  describe('with level="info"', () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "info", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" level="info" message="Information"></turbo-stream>`)

      assert.equal(fake.firstArg, "Information")
    })
  })

  describe('with level="debug"', () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "debug", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" level="debug" message="Debug"></turbo-stream>`)

      assert.equal(fake.firstArg, "Debug")
    })
  })

  describe('with level="error"', () => {
    it("should log message", async () => {
      const fake = sinon.replace(console, "error", sinon.fake())

      await executeStream(`<turbo-stream action="console_log" level="error" message="Error"></turbo-stream>`)

      assert.equal(fake.firstArg, "Error")
    })
  })
})
