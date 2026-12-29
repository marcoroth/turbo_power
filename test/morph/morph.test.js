import { describe, it, assert } from "vitest"
import { fixture, executeStream, registerAction } from "../test_helpers"

registerAction("morph")

describe("morph", () => {
  it("morphs the target element", async () => {
    const element = await fixture('<div id="element" class="old"><p>old</p></div>')

    await executeStream(
      '<turbo-stream action="morph" target="element"><template><div id="element" class="new"><p>new</p></div></template></turbo-stream>',
    )

    assert.equal(document.querySelector("#element"), element)
    assert.equal(element.outerHTML, '<div id="element" class="new"><p>new</p></div>')
  })

  it("morphs the target element with an annotated Rails partial", async () => {
    const element = await fixture('<div id="element" class="old"><p>old</p></div>')

    await executeStream(
      `<turbo-stream action="morph" target="element"><template><!-- BEGIN app/views/posts/_post.html.erb
--><div id="element" class="new"><p>new</p></div>
<!-- END app/views/posts/_post.html.erb --></template></turbo-stream>`,
    )

    assert.equal(document.querySelector("#element"), element)
    assert.equal(element.outerHTML, '<div id="element" class="new"><p>new</p></div>')
  })
})
