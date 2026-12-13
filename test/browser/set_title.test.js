import { describe, it, beforeEach, afterEach, assert } from "vitest"
import { html, fixture, executeStream, registerAction } from "../test_helpers"

registerAction("set_title")

describe("set_title", () => {
  const removeTitles = () => document.querySelectorAll("title").forEach((title) => title.remove())

  beforeEach(removeTitles)
  afterEach(removeTitles)

  describe("with title element present", () => {
    it("should set title", async () => {
      await fixture(html`
        <html>
          <head>
            <title>Title</title>
          </head>
        </html>
      `)

      assert.equal(document.querySelector("title").textContent, "Title")

      await executeStream('<turbo-stream action="set_title" title="My Title"></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "My Title")
    })

    it('should set title with empty "title" attribute', async () => {
      await fixture(html`
        <html>
          <head>
            <title>Title</title>
          </head>
        </html>
      `)

      assert.equal(document.querySelector("title").textContent, "Title")

      await executeStream('<turbo-stream action="set_title" title=""></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "")
    })

    it('should set empty title with missing "title" attribute', async () => {
      await fixture(html`
        <html>
          <head>
            <title>Title</title>
          </head>
        </html>
      `)

      assert.equal(document.querySelector("title").textContent, "Title")

      await executeStream('<turbo-stream action="set_title"></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "")
    })
  })

  describe("with no title element", () => {
    it("should set title", async () => {
      await fixture(html`
        <html>
          <head></head>
        </html>
      `)

      assert.equal(document.querySelector("title"), null)

      await executeStream('<turbo-stream action="set_title" title="My Title"></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "My Title")
    })

    it('should set title with empty "title" attribute', async () => {
      await fixture(html`
        <html>
          <head></head>
        </html>
      `)

      assert.equal(document.querySelector("title"), null)

      await executeStream('<turbo-stream action="set_title" title=""></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "")
    })

    it('should set empty title with missing "title" attribute', async () => {
      await fixture(html`
        <html>
          <head></head>
        </html>
      `)

      assert.equal(document.querySelector("title"), null)

      await executeStream('<turbo-stream action="set_title"></turbo-stream>')

      assert.equal(document.querySelector("title").textContent, "")
    })
  })
})
