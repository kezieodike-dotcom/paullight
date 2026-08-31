export function shouldShowNavigation(
  currentY: number,
  previousY: number,
  currentlyVisible: boolean,
) {
  if (currentY <= 24) return true;

  const delta = currentY - previousY;
  if (Math.abs(delta) < 4) return currentlyVisible;

  return delta < 0;
}
