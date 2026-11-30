/**
 * How much the interface is scaled up on this screen (1 on phones and laptops, more on big
 * monitors and projectors). The CSS is sized in rem and globals.css raises the root font size
 * on large screens; sizes that are worked out in JavaScript multiply by this to match.
 */
export function uiScale(): number {
  if (typeof window === 'undefined') return 1;
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return Math.max(1, root / 16);
}
