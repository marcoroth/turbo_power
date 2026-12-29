import type { TurboStreamAction, TurboStreamActions } from "@hotwired/turbo"

import * as ActionGroups from "./action_groups"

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

export type ActionGroup = Readonly<Record<string, TurboStreamAction>>

export const allActionGroups: readonly ActionGroup[] = Object.freeze(Object.values(ActionGroups))

export function register(
  streamActions: TurboStreamActions,
  actionGroups: readonly ActionGroup[] = allActionGroups,
): void {
  actionGroups.forEach((group) => {
    Object.entries(group).forEach(([name, action]) => {
      // Don't replace an `invoke` action that another library already registered
      if (group === ActionGroups.DeprecatedActions && streamActions[name]) return

      streamActions[name] = action
    })
  })
}
