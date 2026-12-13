import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import routes from "./mock/routes.js"

// Serves the Turbo Frame and Turbo Stream responses in mock/routes.js
function mockRoutes() {
  return {
    name: "turbo_power:mock-routes",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const route = routes.find(
          (route) => route.method.toUpperCase() === request.method && route.url.test(request.url),
        )

        if (route) {
          await route.rawResponse(request, response)
        } else {
          next()
        }
      })
    },
  }
}

export default defineConfig({
  resolve: {
    alias: {
      turbo_power: fileURLToPath(new URL("../src/index.ts", import.meta.url)),
    },
  },
  plugins: [mockRoutes()],
})
