// Original site inks, represented in OKLCH to keep their appearance and centralize the accent.
export const BLOOD_RED = "oklch(57.54928% 0.217238 21.58138)"
export const BLOOD_RED_BRIGHT = "oklch(66.47969% 0.223116 19.75260)"

// Canvas resolves OKLCH to sRGB for APIs such as WebGL that require channels.
export function colorChannels(color = BLOOD_RED): [number, number, number] {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const context = canvas.getContext("2d")!
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data
  return [r!, g!, b!]
}

export function bloodRedShader(): string {
  return `vec3(${colorChannels().map(c => (c / 255).toFixed(8)).join(",")})`
}
