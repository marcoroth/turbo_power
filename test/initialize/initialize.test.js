import { describe, it, assert } from "vitest"
import * as TurboMorph from "turbo-morph"
import * as ActionGroups from "../../src/action_groups"
import TurboPower, * as Exports from "../../src"

const { Actions, AttributeActions, BrowserActions, DeprecatedActions, MorphActions } = Exports

const actionFiles = import.meta.glob("../../src/actions/*.ts", { eager: true })
const normalize = (name) => name.replaceAll("_", "").toLowerCase()
const allActions = Object.assign({}, ...Object.values(actionFiles))

describe("initialize", () => {
  it("registers every action by default", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions)

    assert.deepEqual(streamActions, allActions)
    assert.isFunction(streamActions.add_css_class)
    assert.isFunction(streamActions.morph)
  })

  it("registers a single group", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, BrowserActions)

    assert.deepEqual(streamActions, { ...BrowserActions })
  })

  it("registers groups, single actions and custom actions together", () => {
    const streamActions = {}
    const my_action = () => {}

    TurboPower.initialize(streamActions, {
      ...AttributeActions,
      redirect_to: BrowserActions.redirect_to,
      my_action,
    })

    assert.deepEqual(streamActions, { ...AttributeActions, redirect_to: Actions.redirect_to, my_action })
  })

  it("registers an action under a different name", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, { visit: Actions.turbo_visit })

    assert.deepEqual(streamActions, { visit: Actions.turbo_visit })
  })

  it("keeps previously registered actions", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, AttributeActions)
    TurboPower.initialize(streamActions, BrowserActions)

    assert.deepEqual(streamActions, { ...AttributeActions, ...BrowserActions })
  })

  it("registers nothing when an empty object is provided", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, {})

    assert.deepEqual(streamActions, {})
  })

  it("registers the turbo-morph action with MorphActions", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, MorphActions)

    assert.deepEqual(streamActions, { morph: TurboMorph.morph })
  })

  it("accepts all of Actions without registering its register function", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, { ...Actions })

    assert.deepEqual(streamActions, allActions)
  })

  it("throws for an unknown action without registering anything", () => {
    const streamActions = {}

    assert.throws(
      () => TurboPower.initialize(streamActions, { ...BrowserActions, redirct_to: Actions.redirct_to }),
      TypeError,
      '[TurboPower] "redirct_to" is not a Turbo Stream action, expected a function.',
    )
    assert.deepEqual(streamActions, {})
  })

  it("hints at spreading when a group is passed as an action", () => {
    assert.throws(() => TurboPower.initialize({}, { BrowserActions }), TypeError, "spread it: { ...BrowserActions }")
  })

  it("doesn't replace an existing invoke action", () => {
    const invoke = () => {}
    const streamActions = { invoke }

    TurboPower.initialize(streamActions)

    assert.strictEqual(streamActions.invoke, invoke)
  })

  it("registers invoke when it doesn't exist yet", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, DeprecatedActions)

    assert.deepEqual(streamActions, { invoke: Actions.invoke })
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

      Object.entries(file).forEach(([name, action]) => {
        assert.isFunction(action, `${name} is an action`)
        assert.strictEqual(TurboPower.Actions[name], action, `${name} is exposed on Actions`)
      })
    })
  })
})
