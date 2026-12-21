import { afterEach } from "vitest"
import * as Turbo from "@hotwired/turbo"

import TurboPower from "../src"

const fixtureContainers = new Set()

afterEach(() => {
  fixtureContainers.forEach((container) => container.remove())
  fixtureContainers.clear()
})

export function html(strings, ...values) {
  return strings.reduce((result, string, index) => result + string + (index < values.length ? values[index] : ""), "")
}

export async function fixture(template) {
  const container = document.createElement("div")
  container.innerHTML = template
  document.body.append(container)
  fixtureContainers.add(container)

  await nextFrame()

  return container.firstElementChild
}

export function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()))
}

export function oneEvent(target, eventName) {
  return new Promise((resolve) => target.addEventListener(eventName, resolve, { once: true }))
}

export async function executeStream(html) {
  document.body.insertAdjacentHTML("beforeend", html)
  await nextFrame()
}

export function registerAction(actionName) {
  const action = TurboPower.Actions[actionName]
  TurboPower.register(actionName, action, Turbo.StreamActions)
}

export function fixtureFile(fileName) {
  return `/test/fixtures/${fileName}`
}
