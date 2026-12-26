import {expect, test} from "bun:test"
import {BLOOD_RED, BLOOD_RED_BRIGHT} from "./palette"

test("the generated site palette uses the shared original inks", async () => {
  const css = await Bun.file("./dist/home-src/src/landing/palette.css").text()
  expect(css).toContain(`--blood-red: ${BLOOD_RED}`)
  expect(css).toContain(`--blood-red-bright: ${BLOOD_RED_BRIGHT}`)
})
