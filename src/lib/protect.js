/* Discourages casual copying: no right-click menu, no dragging. A browser must
   download an image to show it, so nothing can prevent copying entirely; the
   real safeguard is that only small, watermarked files are ever published. */
const guard = (e) => {
  if (e.target instanceof Element && e.target.closest("img, [data-protected]")) e.preventDefault();
};

export const protectImages = () => {
  document.addEventListener("contextmenu", guard);
  document.addEventListener("dragstart", guard);
  return () => {
    document.removeEventListener("contextmenu", guard);
    document.removeEventListener("dragstart", guard);
  };
};
