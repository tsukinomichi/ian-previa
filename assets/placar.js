(() => {
  const box = document.querySelector('.placar');
  const list = box.querySelector('.placar-lista');
  const rows = [...list.children];
  const [back, pause, next] = box.querySelectorAll('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, stopped = motion.matches, timer;
  function show(step) {
    current = (current + step + rows.length) % rows.length;
    rows.forEach((row,i) => {
      row.hidden = i !== current;
    });
  }
  function schedule() {
    clearInterval(timer);
    pause.textContent = stopped ? 'Iniciar' : 'Pausar';
    list.setAttribute('aria-live', stopped ? 'polite' : 'off');
    if (!stopped && !document.hidden) timer = setInterval(() => show(1), 5000);
  }
  function move(step) { stopped = true; schedule(); show(step); }
  back.onclick = () => move(-1);
  next.onclick = () => move(1);
  pause.onclick = () => { stopped = !stopped; schedule(); };
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { stopped = motion.matches; schedule(); });
  pause.parentElement.hidden = false;
  show(0);
  schedule();
})();
