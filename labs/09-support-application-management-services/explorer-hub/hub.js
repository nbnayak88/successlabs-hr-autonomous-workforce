'use strict';

const reading = document.getElementById('reading');
let frame;
function updateReading() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const root = document.scrollingElement;
    const distance = root.scrollHeight - root.clientHeight;
    const fraction = distance > 0 ? Math.max(0, Math.min(1, root.scrollTop / distance)) : 0;
    reading.style.width = fraction * 100 + '%';
  });
}
window.addEventListener('scroll', updateReading, {passive: true});
window.addEventListener('resize', updateReading);
window.addEventListener('pageshow', updateReading);
new ResizeObserver(updateReading).observe(document.body);
updateReading();
