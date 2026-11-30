// Typed by shape: importing postcss's own Plugin type clashes with the copy Vite bundles.
interface Decl {
  value: string;
  source?: { input: { file?: string } };
}

/**
 * Big screens and projectors: every size in the site's own CSS is written in px. This turns
 * those px into rem (16px = 1rem) when the CSS is built, so the whole interface grows with the
 * root font size. globals.css raises that size on large screens only, so phones and laptops
 * look exactly as before.
 *
 * Left alone: 1px and smaller (hairline borders), media/container query conditions (those
 * describe the screen, not the interface), url(...) and quoted strings, and CSS from packages.
 */
const TOKEN = /url\([^)]*\)|"[^"]*"|'[^']*'|(-?\d*\.?\d+)px\b/g;

export function convertPx(value: string): string {
  return value.replace(TOKEN, (m, num: string | undefined) => {
    if (num === undefined) return m;
    const n = parseFloat(num);
    if (Math.abs(n) <= 1) return m;
    return `${+(n / 16).toFixed(5)}rem`;
  });
}

export function pxToRem() {
  return {
    postcssPlugin: 'px-to-rem',
    Declaration(decl: Decl) {
      if (!decl.value.includes('px')) return;
      const file = (decl.source?.input.file ?? '').replace(/\\/g, '/');
      if (!file.includes('/src/')) return;
      decl.value = convertPx(decl.value);
    },
  };
}
pxToRem.postcss = true;
