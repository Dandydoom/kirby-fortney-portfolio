// Click any project image to see it full size.
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.media img').forEach(img => {
  if (img.closest('a')) return;
  img.addEventListener('click', () => { boxImg.src = img.src; boxImg.alt = img.alt; box.hidden = false; });
});
box.addEventListener('click', () => { box.hidden = true; boxImg.src = ''; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });

// Figma prototype link (fill in FIGMA_URL when it's ready)
const FIGMA_URL = 'https://www.figma.com/proto/q80ZO9v3TVjvDAb4JKLvku/DeadFigma?node-id=3-2&starting-point-node-id=3%3A2';
if (FIGMA_URL) {
  document.getElementById('figma-link').innerHTML =
    '<a href="' + FIGMA_URL + '" target="_blank" rel="noopener">Click through the prototype ↗</a>';
}
