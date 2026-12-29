import type { StreamElement } from "@hotwired/turbo"
import * as TurboMorph from "turbo-morph"

// `turbo-morph` is bundled and not a dependency, so the type declarations can't reference it
export const morph: (this: StreamElement) => void = TurboMorph.morph
