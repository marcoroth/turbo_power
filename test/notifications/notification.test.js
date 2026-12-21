import { vi, describe, it, assert } from "vitest"
import { executeStream, registerAction } from "../test_helpers"

registerAction("notification")

function stubNotification(permission, requestPermission) {
  const Notification = vi.fn()
  Notification.permission = permission
  Notification.requestPermission = vi.fn().mockResolvedValue(requestPermission)
  vi.stubGlobal("Notification", Notification)

  return Notification
}

describe("notification", () => {
  describe("Notification is not supported", () => {
    it("alerts with a message", async () => {
      vi.stubGlobal("Notification", undefined)
      const alert = vi.spyOn(window, "alert").mockImplementation(() => {})

      await executeStream(`<turbo-stream action="notification"></turbo-stream>`)

      assert.equal(alert.mock.calls.length, 1)
      assert.deepEqual(alert.mock.calls[0], ["This browser does not support desktop notification"])
    })
  })

  describe("requestPermission is required", () => {
    it("permission is granted", async () => {
      const stub = stubNotification("default", "granted")

      await executeStream(`<turbo-stream action="notification"></turbo-stream>`)

      assert.equal(stub.mock.calls.length, 1)
    })

    it("permission is denied", async () => {
      const stub = stubNotification("default", "denied")

      await executeStream(`<turbo-stream action="notification" ></turbo-stream>`)

      assert.equal(stub.mock.calls.length, 0)
    })
  })

  describe("permission was denied", () => {
    it("creates no notification", async () => {
      const stub = stubNotification("denied")

      await executeStream(`<turbo-stream action="notification" ></turbo-stream>`)

      assert.equal(stub.mock.calls.length, 0)
    })
  })

  describe("permission was granted", () => {
    it("creates the notification with title only", async () => {
      const stub = stubNotification("granted")

      await executeStream(
        `<turbo-stream
          action="notification"
          title="May I have your attention..."
          ></turbo-stream>`,
      )

      assert.equal(stub.mock.calls.length, 1)
      assert.equal(stub.mock.calls[0][0], "May I have your attention...")
      assert.deepEqual(stub.mock.calls[0][1], {})
    })

    it("creates the notification with title and options", async () => {
      const stub = stubNotification("granted")

      await executeStream(
        `<turbo-stream
          action="notification"
          title="May I have your attention..."
          dir="ltr"
          lang="EN"
          badge="https://example.com/badge.png"
          body="This is displayed below the title."
          tag="Demo"
          icon="https://example.com/icon.png"
          image="https://example.com/image.png"
          data='{"arbitrary": "data"}'
          vibrate="[200, 100, 200]"
          renotify="true"
          require-interaction="true"
          actions='[{"action": "respond", "title": "Please respond", "icon": "https://example.com/icon.png"}]'
          silent="true"
          ></turbo-stream>`,
      )

      assert.equal(stub.mock.calls.length, 1)
      assert.equal(stub.mock.calls[0][0], "May I have your attention...")
      assert.deepEqual(stub.mock.calls[0][1], {
        dir: "ltr",
        lang: "EN",
        badge: "https://example.com/badge.png",
        body: "This is displayed below the title.",
        tag: "Demo",
        icon: "https://example.com/icon.png",
        image: "https://example.com/image.png",
        data: { arbitrary: "data" },
        vibrate: [200, 100, 200],
        renotify: true,
        requireInteraction: true,
        actions: [{ action: "respond", title: "Please respond", icon: "https://example.com/icon.png" }],
        silent: true,
      })
    })

    it("creates the notification with title and escaped options", async () => {
      const stub = stubNotification("granted")

      await executeStream(
        `<turbo-stream
          title="May I have your attention..."
          dir="ltr"
          lang="EN"
          badge="https://example.com/badge.png"
          body="This is displayed below the title."
          tag="Demo" icon="https://example.com/icon.png"
          image="https://example.com/image.png"
          data="{&quot;arbitrary&quot;:&quot;data&quot;}"
          vibrate="[200,100,200]"
          renotify="true"
          require-interaction="true"
          actions="[{&quot;action&quot;:&quot;respond&quot;,&quot;title&quot;:&quot;Please respond&quot;,&quot;icon&quot;:&quot;https://example.com/icon.png&quot;}]"
          silent="true"
          action="notification"
        ></turbo-stream>`,
      )

      assert.equal(stub.mock.calls.length, 1)
      assert.equal(stub.mock.calls[0][0], "May I have your attention...")
      assert.deepEqual(stub.mock.calls[0][1], {
        dir: "ltr",
        lang: "EN",
        badge: "https://example.com/badge.png",
        body: "This is displayed below the title.",
        tag: "Demo",
        icon: "https://example.com/icon.png",
        image: "https://example.com/image.png",
        data: { arbitrary: "data" },
        vibrate: [200, 100, 200],
        renotify: true,
        requireInteraction: true,
        actions: [{ action: "respond", title: "Please respond", icon: "https://example.com/icon.png" }],
        silent: true,
      })
    })
  })
})
