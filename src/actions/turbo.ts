import type { Action, StreamElement, VisitOptions } from "@hotwired/turbo"

export function turbo_visit(this: StreamElement) {
  const location = this.getAttribute("location") || "/"
  const turboAction = (this.getAttribute("turbo-action") || "advance") as Action
  const turboFrame = this.getAttribute("turbo-frame")
  const options: Partial<VisitOptions> = {
    action: turboAction,
  }

  if (turboFrame) {
    options.frame = turboFrame
  }

  window.Turbo.visit(location, options)
}

export function turbo_history_push(this: StreamElement) {
  const url = this.getAttribute("url")
  if (!url) return

  window.Turbo.session.history.push(new URL(url, document.baseURI))
}

export function turbo_history_replace(this: StreamElement) {
  const url = this.getAttribute("url")
  if (!url) return

  window.Turbo.session.history.replace(new URL(url, document.baseURI))
}

export function turbo_clear_cache() {
  window.Turbo.cache.clear()
}
