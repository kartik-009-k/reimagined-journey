export function animateCounters(root = document) {
  root.querySelectorAll('[data-count]').forEach((element) => {
    const target = Number(element.dataset.count);
    let value = 0;

    function tick() {
      value += Math.max(1, Math.ceil(target / 32));
      element.textContent = Math.min(value, target);
      if (value < target) requestAnimationFrame(tick);
    }

    tick();
  });
}
