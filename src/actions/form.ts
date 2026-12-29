import type { StreamElement } from "@hotwired/turbo"

export function reset_form(this: StreamElement) {
  this.targetElements.forEach((form: Element) => (form as HTMLFormElement).reset())
}

export function input_select(this: StreamElement) {
  this.targetElements.forEach((input: Element) => (input as HTMLInputElement).select())
}
