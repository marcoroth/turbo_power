import { vi, describe, it, beforeEach, afterEach, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("remove_storage_item")

describe("remove_storage_item", () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })

  describe("warnings", () => {
    it("should do nothing and print warning if attribute is empty", async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "key" provided for Turbo Streams operation "remove_storage_item"'

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="remove_storage_item" key=""></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })

    it('should do nothing and print warning if "attribute" attribute is missing', async () => {
      const fake = vi.spyOn(console, "warn").mockImplementation(() => {})
      const expectedWarning = '[TurboPower] no "key" provided for Turbo Streams operation "remove_storage_item"'

      assert.equal(fake.mock.calls.length, 0)

      await executeStream('<turbo-stream action="remove_storage_item"></turbo-stream>')

      assert.equal(fake.mock.calls.length, 1)
      assert.equal(fake.mock.calls[0][0], expectedWarning)
    })
  })

  describe("localStorage", () => {
    it("should remove local storage item with no type", async () => {
      localStorage.setItem("key1", "value1")
      sessionStorage.setItem("key1", "value1")

      assert.equal(localStorage.getItem("key1"), "value1")
      assert.equal(sessionStorage.getItem("key1"), "value1")

      await executeStream('<turbo-stream action="remove_storage_item" key="key1"></turbo-stream>')

      assert.equal(localStorage.getItem("key1"), null)
      assert.equal(sessionStorage.getItem("key1"), "value1")
    })

    it('should remove local storage item with "type=local"', async () => {
      localStorage.setItem("key2", "value2")
      sessionStorage.setItem("key2", "value2")

      assert.equal(localStorage.getItem("key2"), "value2")
      assert.equal(sessionStorage.getItem("key2"), "value2")

      await executeStream('<turbo-stream action="remove_storage_item" key="key2" type="local"></turbo-stream>')

      assert.equal(localStorage.getItem("key2"), null)
      assert.equal(sessionStorage.getItem("key2"), "value2")
    })
  })

  describe("sessionStorage", () => {
    it('should remove session storage item with "type=session"', async () => {
      sessionStorage.setItem("key3", "value3")
      localStorage.setItem("key3", "value3")

      assert.equal(sessionStorage.getItem("key3"), "value3")
      assert.equal(localStorage.getItem("key3"), "value3")

      await executeStream('<turbo-stream action="remove_storage_item" key="key3" type="session"></turbo-stream>')

      assert.equal(sessionStorage.getItem("key3"), null)
      assert.equal(localStorage.getItem("key3"), "value3")
    })
  })
})
