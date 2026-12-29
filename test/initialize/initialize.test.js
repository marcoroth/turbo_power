import { describe, it, assert } from "vitest"
import * as TurboMorph from "turbo-morph"
import TurboPower, * as Exports from "../../src"

const { ActionGroups, allActionGroups, AttributeActions, BrowserActions, DeprecatedActions, MorphActions } = Exports

const actionFiles = import.meta.glob("../../src/actions/*.ts", { eager: true })
const normalize = (name) => name.replaceAll("_", "").toLowerCase()
const actionNames = (...groups) => groups.flatMap((group) => Object.keys(group)).sort()

describe("initialize", () => {
  it("registers every action when no groups are specified", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions)

    assert.deepEqual(Object.keys(streamActions).sort(), actionNames(...Object.values(actionFiles)))
    assert.isFunction(streamActions.add_css_class)
    assert.isFunction(streamActions.morph)
  })

  it("registers only the provided action groups", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [AttributeActions, BrowserActions])

    assert.deepEqual(Object.keys(streamActions).sort(), actionNames(AttributeActions, BrowserActions))
    assert.isUndefined(streamActions.morph)
  })

  it("registers nothing when an empty array is provided", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [])

    assert.deepEqual(streamActions, {})
  })

  it("registers the turbo-morph action with MorphActions", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [MorphActions])

    assert.deepEqual(Object.keys(streamActions), ["morph"])
    assert.strictEqual(streamActions.morph, TurboMorph.morph)
  })

  it("doesn't replace an existing invoke action", () => {
    const invoke = () => {}
    const streamActions = { invoke }

    TurboPower.initialize(streamActions)

    assert.strictEqual(streamActions.invoke, invoke)
  })

  it("registers invoke when it doesn't exist yet", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [DeprecatedActions])

    assert.strictEqual(streamActions.invoke, DeprecatedActions.invoke)
  })
})

describe("Actions.register", () => {
  it("can be called directly with a subset of action groups", () => {
    const streamActions = {}

    TurboPower.Actions.register(streamActions, [AttributeActions])

    assert.deepEqual(Object.keys(streamActions).sort(), actionNames(AttributeActions))
  })
})

describe("action groups", () => {
  it("has one group for every file in src/actions", () => {
    const fileNames = Object.keys(actionFiles).map((path) => path.split("/").pop().replace(".ts", ""))

    assert.isNotEmpty(fileNames)
    assert.sameMembers(
      Object.keys(ActionGroups).map(normalize),
      fileNames.map((name) => normalize(`${name}_actions`)),
    )
  })

  Object.entries(actionFiles).forEach(([path, file]) => {
    const fileName = path.split("/").pop().replace(".ts", "")
    const groupName = Object.keys(ActionGroups).find((name) => normalize(name) === normalize(`${fileName}_actions`))

    it(`exposes the actions in ${fileName}.ts`, () => {
      assert.isDefined(groupName)
      assert.deepEqual(Object.keys(ActionGroups[groupName]), Object.keys(file))
      assert.strictEqual(Exports[groupName], ActionGroups[groupName])
      assert.strictEqual(TurboPower[groupName], ActionGroups[groupName])
      assert.include(allActionGroups, ActionGroups[groupName])

      Object.entries(file).forEach(([name, action]) => {
        assert.isFunction(action, `${name} is an action`)
        assert.strictEqual(TurboPower.Actions[name], action, `${name} is exposed on Actions`)
      })
    })
  })
})
