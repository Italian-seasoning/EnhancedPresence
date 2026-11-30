// GPL-3.0-or-later. Viewport coordinates, including a safe fallback for menu entry points.
export function panelPosition(anchor, width, height, viewportWidth, viewportHeight) {
  const gap = 8, inset = 12;
  const left = Math.max(inset, Math.min((anchor?.right ?? viewportWidth - inset) - width, viewportWidth - width - inset));
  const above = (anchor?.top ?? viewportHeight - inset) - gap - height;
  const top = above >= inset ? Math.min(above, Math.max(inset, viewportHeight - height - inset)) : Math.max(inset, Math.min((anchor?.bottom ?? inset) + gap, viewportHeight - height - inset));
  return { left, top };
}
