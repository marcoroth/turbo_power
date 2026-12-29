import { describe, it, assert, beforeEach } from "vitest"
import * as TurboNamespace from "@hotwired/turbo"
import { StreamActions } from "@hotwired/turbo"
import { Turbo } from "@hotwired/turbo-rails"
import TurboPower from "../../src"
import { executeStream, fixture } from "../test_helpers"

const imports = {
  'import * as Turbo from "@hotwired/turbo"': TurboNamespace.StreamActions,
  'import { StreamActions } from "@hotwired/turbo"': StreamActions,
  'import { Turbo } from "@hotwired/turbo-rails"': Turbo.StreamActions,
}

describe("initialize with the StreamActions of Turbo", () => {
  beforeEach(() => {
    delete StreamActions.add_css_class
  })

  Object.entries(imports).forEach(([statement, streamActions]) => {
    it(`works with ${statement}`, async () => {
      const element = await fixture('<div id="element"></div>')

      TurboPower.initialize(streamActions)
      await executeStream(
        '<turbo-stream action="add_css_class" target="element" classes="active"><template></template></turbo-stream>',
      )

      assert.isTrue(element.classList.contains("active"))
    })
  })
})
