import * as Turbo from "@hotwired/turbo"
import type { BrowserAdapter, TurboStreamAction, TurboStreamActions } from "@hotwired/turbo"

import * as ActionGroups from "./action_groups"
import * as Actions from "./actions"
import * as Utils from "./utils"

export * as Actions from "./actions"
export * as Utils from "./utils"

export * from "./action_groups"

declare global {
  interface Window {
    Turbo: typeof Turbo & {
      navigator: {
        adapter: BrowserAdapter
      }
    }
  }
}

export function initialize(streamActions: TurboStreamActions, actions?: TurboStreamActions): void {
  Actions.register(streamActions, actions)
}

export function register(name: string, action: TurboStreamAction, streamActions: TurboStreamActions) {
  streamActions[name] = action
}

export default {
  initialize,
  register,
  Actions,
  Utils,
  ...ActionGroups,
}
