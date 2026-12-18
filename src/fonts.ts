import { continueRender, delayRender, staticFile } from "remotion";

// Project font: IRANSansX (from "IranSansX Pro.rar" in the repo root), Farsi-numerals cut.
// DemiBold for text/labels, Black for headlines and hero numbers. Always use these two names — no other fonts.
// More weights: extract them from the .rar into public/fonts/ and add them below.
export const FONT_TEXT = "IRANSansX";
export const FONT_NUM = "IRANSansX Black";

const fonts: [string, string][] = [
  [FONT_TEXT, "fonts/IRANSansXFaNum-DemiBold.ttf"],
  [FONT_NUM, "fonts/IRANSansXFaNum-Black.ttf"],
];

const handle = delayRender("Loading fonts");
Promise.all(
  fonts.map(([family, file]) => {
    const face = new FontFace(family, `url('${staticFile(file)}') format('truetype')`);
    return face.load().then((f) => document.fonts.add(f));
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => console.error("Font load failed", err));
