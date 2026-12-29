import type { Action, StreamElement, VisitOptions } from "@hotwired/turbo"
import Proxy from "../proxy"

export function reload(this: StreamElement) {
  window.location.reload()
}

export function redirect_to(this: StreamElement) {
  const url = this.getAttribute("url") || "/"
  const turboAction = (this.getAttribute("turbo-action") || "advance") as Action
  const turboFrame = this.getAttribute("turbo-frame")
  const turbo = this.getAttribute("turbo") !== "false"
  const options: Partial<VisitOptions> = {
    action: turboAction,
  }

  if (turboFrame) {
    options.frame = turboFrame
  }

  if (turbo && window.Turbo) {
    window.Turbo.visit(url, options)
  } else {
    Proxy.location.assign(url)
  }
}

export function scroll_into_view(this: StreamElement) {
  const alignToTop = this.getAttribute("align-to-top")
  const block = this.getAttribute("block") as ScrollLogicalPosition
  const inline = this.getAttribute("inline") as ScrollLogicalPosition
  const behavior = this.getAttribute("behavior") as ScrollBehavior

  if (alignToTop) {
    this.targetElements.forEach((element: Element) => element.scrollIntoView(alignToTop === "true"))
  } else if (block || inline || behavior) {
    const options: ScrollIntoViewOptions = {}

    if (block) options.block = block
    if (inline) options.inline = inline
    if (behavior) options.behavior = behavior

    this.targetElements.forEach((element: Element) => element.scrollIntoView(options))
  } else {
    this.targetElements.forEach((element: Element) => element.scrollIntoView())
  }
}

export function set_focus(this: StreamElement) {
  this.targetElements.forEach((element: Element) => (element as HTMLElement).focus())
}

export function set_title(this: StreamElement) {
  const title = this.getAttribute("title") || ""
  let titleElement = document.head.querySelector("title")

  if (!titleElement) {
    titleElement = document.createElement("title")
    document.head.appendChild(titleElement)
  }

  titleElement.textContent = title
}

function beforeUnloadHandler(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = "" // some browsers require returnValue set to show the prompt
}

export function set_beforeunload(this: StreamElement) {
  window.addEventListener("beforeunload", beforeUnloadHandler)
}

export function clear_beforeunload(this: StreamElement) {
  window.removeEventListener("beforeunload", beforeUnloadHandler)
}
