import type { StreamElement, TurboStreamActions } from "@hotwired/turbo"

export function reset_form(this: StreamElement) {
  this.targetElements.forEach((form: Element) => (form as HTMLFormElement).reset())
}

export function input_select(this: StreamElement) {
  this.targetElements.forEach((input: Element) => (input as HTMLInputElement).select())
}

export function registerFormActions(streamActions: TurboStreamActions) {
  streamActions.reset_form = reset_form
  streamActions.input_select = input_select
}
