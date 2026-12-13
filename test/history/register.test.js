import { describe, it, assert } from "vitest"
import TurboPower from "../../src"

describe("registerHistoryActions", () => {
  it("registers all history actions", () => {
    const streamActions = {}
    const actionNames = ["push_state", "replace_state", "history_back", "history_forward", "history_go"]

    TurboPower.Actions.registerHistoryActions(streamActions)

    actionNames.forEach((name) => {
      assert.typeOf(streamActions[name], "function", `${name} not registered`)
    })
  })
})
