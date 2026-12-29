import type { TurboStreamActions } from "@hotwired/turbo"

import * as ActionGroups from "./action_groups"
import { invoke } from "./actions/deprecated"

export * from "./actions/attribute"
export * from "./actions/browser"
export * from "./actions/debug"
export * from "./actions/deprecated"
export * from "./actions/document"
export * from "./actions/dom"
export * from "./actions/event"
export * from "./actions/form"
export * from "./actions/history"
export * from "./actions/morph"
export * from "./actions/notification"
export * from "./actions/storage"
export * from "./actions/turbo"
export * from "./actions/turbo_frame"
export * from "./actions/turbo_progress_bar"

const allActions: TurboStreamActions = Object.assign({}, ...Object.values(ActionGroups))

export function register(streamActions: TurboStreamActions, actions: TurboStreamActions = allActions): void {
  // `register` is exported next to the actions, skip it so that `{ ...Actions }` can be passed
  const entries = Object.entries(actions).filter(([, action]) => action !== register)

  entries.forEach(([name, action]) => {
    if (typeof action !== "function") {
      const hint = action ? ` If it's an action group, spread it: { ...${name} }` : ""

      throw new TypeError(`[TurboPower] "${name}" is not a Turbo Stream action, expected a function.${hint}`)
    }
  })

  entries.forEach(([name, action]) => {
    // Don't replace an `invoke` action that another library already registered
    if (action === invoke && streamActions[name]) return

    streamActions[name] = action
  })
}
