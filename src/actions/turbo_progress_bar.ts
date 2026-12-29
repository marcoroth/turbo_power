import type { StreamElement } from "@hotwired/turbo"

export function turbo_progress_bar_set_value(this: StreamElement) {
  const value = this.getAttribute("value") || 0

  window.Turbo.navigator.adapter.progressBar.setValue(Number(value))
}

export function turbo_progress_bar_show(this: StreamElement) {
  window.Turbo.navigator.adapter.progressBar.show()
}

export function turbo_progress_bar_hide(this: StreamElement) {
  window.Turbo.navigator.adapter.progressBar.hide()
}
