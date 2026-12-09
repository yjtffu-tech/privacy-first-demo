/**
 * fontkit 3.x ships no TypeScript declarations. We only need the default
 * export accepted by @cantoo/pdf-lib's registerFontkit(); its shape is opaque
 * to our code, so a loose declaration is sufficient.
 */
declare module 'fontkit' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fontkit: any;
  export default fontkit;
}
