import { readFileSync } from "node:fs"
import { defineConfig } from "rolldown"

const { version } = JSON.parse(readFileSync("./package.json", "utf8"))
const banner = `/*\n * TurboPower ${version}\n */`

export default defineConfig({
  input: "src/index.ts",
  external: ["@hotwired/turbo"],
  transform: {
    target: "es2017",
  },
  output: [
    {
      name: "TurboPower",
      file: "dist/turbo_power.umd.js",
      format: "umd",
      exports: "named",
      postBanner: banner,
      strict: true,
      generatedCode: {
        symbols: false,
      },
      globals: {
        "@hotwired/turbo": "Turbo",
      },
    },
    {
      file: "dist/turbo_power.js",
      format: "es",
      postBanner: banner,
    },
  ],
})
