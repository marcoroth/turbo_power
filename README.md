<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero.png" height="340px">
  </picture>
</p>

<h1 align="center">TurboPower</h1>

<p align="center">
  <a href="https://github.com/marcoroth/turbo_power">
    <img src="https://github.com/marcoroth/turbo_power/actions/workflows/tests.yml/badge.svg">
  </a>
  <a href="https://www.npmjs.com/package/turbo_power">
    <img alt="NPM Version" src="https://img.shields.io/npm/v/turbo_power?logo=npm&color=38C160">
  </a>

  <a href="https://www.npmjs.com/package/turbo_power">
    <img alt="NPM Downloads" src="https://img.shields.io/npm/dm/turbo_power?logo=npm&color=38C160">
  </a>
  <a href="https://bundlephobia.com/package/turbo_power">
    <img alt="NPM Bundle Size" src="https://img.shields.io/bundlephobia/minzip/turbo_power?label=bundle%20size&logo=npm">
  </a>
</p>

## Getting Started

`turbo_power` is a power-pack for Turbo Streams. It provides Turbo Streams with a bunch of new actions and additionally adds the `morph` action from [`turbo-morph`](https://github.com/marcoroth/turbo-morph).

**Note:** Requires Turbo **8.0+**

## Getting Started

```bash
yarn add turbo_power
```

```diff
// application.js
import * as Turbo from '@hotwired/turbo'

+import TurboPower from 'turbo_power'
+TurboPower.initialize(Turbo.StreamActions)
```

> [!NOTE]
> **TypeScript users:** `turbo_power`'s type declarations re-export types from `@hotwired/turbo`, which since Turbo 8 ships its types via the community-maintained [`@types/hotwired__turbo`](https://www.npmjs.com/package/@types/hotwired__turbo) package. It isn't a runtime dependency of `turbo_power`, so if you consume the types you'll want to install it yourself:
>
> ```bash
> yarn add --dev @types/hotwired__turbo
> ```

### Registering only specific actions

By default `initialize` registers every action. If you only need some of them, pass an object with the actions you want as the second argument:

```js
// application.js
import * as Turbo from '@hotwired/turbo'

import TurboPower, { AttributeActions, BrowserActions } from 'turbo_power'

TurboPower.initialize(Turbo.StreamActions, { ...AttributeActions, ...BrowserActions })
```

Every action belongs to a group, and every group is exported as a constant. See [Custom Actions](#custom-actions) for the actions in each group:

| Group                                                     | Constant                  |
|-----------------------------------------------------------|---------------------------|
| [DOM Actions](#dom-actions)                               | `DOMActions`              |
| [Morph Actions](#morph-actions)                           | `MorphActions`            |
| [Attribute Actions](#attribute-actions)                   | `AttributeActions`        |
| [Event Actions](#event-actions)                           | `EventActions`            |
| [Form Actions](#form-actions)                             | `FormActions`             |
| [Storage Actions](#storage-actions)                       | `StorageActions`          |
| [Browser Actions](#browser-actions)                       | `BrowserActions`          |
| [Document Actions](#document-actions)                     | `DocumentActions`         |
| [Browser History Actions](#browser-history-actions)       | `HistoryActions`          |
| [Debug Actions](#debug-actions)                           | `DebugActions`            |
| [Notification Actions](#notification-actions)             | `NotificationActions`     |
| [Turbo Actions](#turbo-actions)                           | `TurboActions`            |
| [Turbo Progress Bar Actions](#turbo-progress-bar-actions) | `TurboProgressBarActions` |
| [Turbo Frame Actions](#turbo-frame-actions)               | `TurboFrameActions`       |
| Deprecated Actions (`invoke`)                             | `DeprecatedActions`       |

The groups are also available on the default export, for example as `TurboPower.BrowserActions`.

You can mix groups with single actions and your own actions. The key is the name the action is registered with:

```js
import TurboPower, { AttributeActions, BrowserActions } from 'turbo_power'

TurboPower.initialize(Turbo.StreamActions, {
  ...AttributeActions,
  redirect_to: BrowserActions.redirect_to,
  my_action() {
    console.log(this.targetElements)
  },
})
```

## Getting Started with Rails

Checkout the instructions in the [`turbo_power-rails`](https://github.com/marcoroth/turbo_power-rails) repo.

## Getting Started with Django

Checkout the doc of the [`django-turbo-helper`](https://github.com/rails-inspire-django/django-turbo-helper) repo.

## Custom Actions

### DOM Actions

Constant: `DOMActions`

* `turbo_stream.graft(targets, parent, **attributes)`
* `turbo_stream.inner_html(targets, html = nil, **attributes, &block)`
* `turbo_stream.insert_adjacent_html(targets, html = nil, position: 'beforeend', **attributes, &block)`
* `turbo_stream.insert_adjacent_text(targets, text, position: 'beforebegin', **attributes)`
* `turbo_stream.outer_html(targets, html = nil, **attributes, &block)`
* `turbo_stream.text_content(targets, text, **attributes)`
* `turbo_stream.set_meta(name, content, **attributes)`


### Morph Actions

Constant: `MorphActions`

* [`turbo_stream.morph(targets, html = nil, **attributes, &block)`](https://github.com/marcoroth/turbo-morph)


### Attribute Actions

Constant: `AttributeActions`

* `turbo_stream.add_css_class(targets, classes, **attributes)`
* `turbo_stream.remove_attribute(targets, attribute, **attributes)`
* `turbo_stream.remove_css_class(targets, classes, **attributes)`
* `turbo_stream.set_attribute(targets, attribute, value, **attributes)`
* `turbo_stream.set_dataset_attribute(targets, attribute, value, **attributes)`
* `turbo_stream.set_property(targets, name, value, **attributes)`
* `turbo_stream.set_style(targets, name, value, **attributes)`
* `turbo_stream.set_styles(targets, styles, **attributes)`
* `turbo_stream.set_value(targets, value, **attributes)`
* `turbo_stream.toggle_attribute(targets, attribute, force = "false", **attributes)`
* `turbo_stream.toggle_css_class(targets, classes, **attributes)`
* `turbo_stream.replace_css_class(targets, from, to, **attributes)`


### Event Actions

Constant: `EventActions`

* `turbo_stream.dispatch_event(targets, name, detail: {}, **attributes)`


### Form Actions

Constant: `FormActions`

* `turbo_stream.reset_form(targets, **attributes)`
* `turbo_stream.input_select(targets, **attributes)`


### Storage Actions

Constant: `StorageActions`

* `turbo_stream.clear_storage(type, **attributes)`
* `turbo_stream.clear_local_storage(**attributes)`
* `turbo_stream.clear_session_storage(**attributes)`
* `turbo_stream.remove_storage_item(key, type, **attributes)`
* `turbo_stream.remove_local_storage_item(key, **attributes)`
* `turbo_stream.remove_session_storage_item(key, **attributes)`
* `turbo_stream.set_storage_item(key, value, type, **attributes)`
* `turbo_stream.set_local_storage_item(key, value, **attributes)`
* `turbo_stream.set_session_storage_item(key, value, **attributes)`


### Browser Actions

Constant: `BrowserActions`

* `turbo_stream.reload(**attributes)`
* `turbo_stream.redirect_to(url, turbo_action = "advance", turbo_frame = nil, **attributes)`
* `turbo_stream.scroll_into_view(**attributes)`
  * `turbo_stream.scroll_into_view(targets)`
  * `turbo_stream.scroll_into_view(targets, align_to_top)`
  * `turbo_stream.scroll_into_view(targets, behavior:, block:, inline:)`
* `turbo_stream.set_focus(targets, **attributes)`
* `turbo_stream.set_title(title, **attributes)`
* `turbo_stream.set_beforeunload(**attributes)`
* `turbo_stream.clear_beforeunload(**attributes)`


### Document Actions

Constant: `DocumentActions`

* `turbo_stream.set_cookie(cookie, **attributes)`
* `turbo_stream.set_cookie_item(key, value, **attributes)`


### Browser History Actions

Constant: `HistoryActions`

* `turbo_stream.history_back(**attributes)`
* `turbo_stream.history_forward(**attributes)`
* `turbo_stream.history_go(delta = 0, **attributes)`
* `turbo_stream.push_state(url, title = "", state = {}, **attributes)`
* `turbo_stream.replace_state(url, title = "", state = {}, **attributes)`

> [!NOTE]
> `push_state` and `replace_state` use the browser's history directly, so Turbo Drive can't restore the page when navigating back to these entries. Use [`turbo_history_push` and `turbo_history_replace`](#turbo-actions) if your app uses Turbo Drive.


### Debug Actions

Constant: `DebugActions`

* `turbo_stream.console_log(message, level = :log, **attributes)`
* `turbo_stream.console_table(data, columns, **attributes)`


### Notification Actions

Constant: `NotificationActions`

* `turbo_stream.notification(title, **attributes)`


### Turbo Actions

Constant: `TurboActions`

* `turbo_stream.turbo_visit(location, turbo_action = "advance", turbo_frame = nil, **attributes)`
* `turbo_stream.turbo_history_push(url, **attributes)`
* `turbo_stream.turbo_history_replace(url, **attributes)`
* `turbo_stream.turbo_clear_cache(**attributes)`


### Turbo Progress Bar Actions

Constant: `TurboProgressBarActions`

* `turbo_stream.turbo_progress_bar_show(**attributes)`
* `turbo_stream.turbo_progress_bar_hide(**attributes)`
* `turbo_stream.turbo_progress_bar_set_value(value, **attributes)`


### Turbo Frame Actions

Constant: `TurboFrameActions`

* `turbo_stream.turbo_frame_reload(frame_id, **attributes)`
* `turbo_stream.turbo_frame_set_src(frame_id, src, **attributes)`


## Previous Art

TurboPower is heavily inspired by [CableReady](https://github.com/stimulusreflex/cable_ready) and its operations. This library aims to bring the same level of operation-diversity to Turbo Streams.

## Development

To run the tests:

```bash
yarn test
```

## Preview builds

Every commit on `main` and every pull request opened by a maintainer is published as a preview package to [pkg.pr.new](https://pkg.pr.new/~/marcoroth/turbo_power), and a bot comments the install command on the pull request. For a pull request from a fork, a maintainer needs to add the `release-preview` label to opt it in.

To try an unreleased build, install it from a commit SHA or pull request number:

```bash
npm install https://pkg.pr.new/turbo_power@{commit}
```

```bash
yarn add https://pkg.pr.new/turbo_power@{commit}
```

## Acknowledgments

`turbo_power` is [MIT-licensed](LICENSE) open-source software from [Marco Roth](https://github.com/marcoroth).

`turbo-morph` is [MIT-licensed](https://github.com/marcoroth/turbo-morph/blob/master/LICENSE) open-source software from [Marco Roth](https://github.com/marcoroth).

Turbo is [MIT-licensed](https://github.com/hotwired/turbo/blob/main/MIT-LICENSE) open-source software from [Basecamp](https://basecamp.com/).
