(() => {
  const box = document.querySelector('.placar');
  const list = box.querySelector('.placar-lista');
  const rows = [...list.children];
  const [back, pause, next] = box.querySelectorAll('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, stopped = motion.matches, timer;
  const fmt = new Intl.NumberFormat('pt-BR');
  const values = [...list.querySelectorAll('dd')].map(el => [el, el.textContent]);
  let frame;
  function finish() {
    cancelAnimationFrame(frame);
    for (const [el, text] of values) el.textContent = text;
  }
  function count() {
    finish();
    if (motion.matches || stopped || document.hidden) return;
    const active = values.filter(([el,text]) => text !== '2008' && rows[current].contains(el));
    const start = performance.now();
    function draw(now) {
      const t = Math.min(1, Math.max(0,(now-start)/800));
      for (const [el,text] of active) {
        el.textContent = fmt.format(Math.round(Number(text.replaceAll('.',''))*(1-(1-t)**3)));
      }
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  function show(step) {
    current = (current + step + rows.length) % rows.length;
    rows.forEach((row,i) => {
      row.hidden = i !== current;
    });
    count();
  }
  function schedule() {
    clearInterval(timer);
    if (stopped || document.hidden) finish();
    pause.textContent = stopped ? 'Iniciar' : 'Pausar';
    list.setAttribute('aria-live', stopped ? 'polite' : 'off');
    if (!stopped && !document.hidden) timer = setInterval(() => show(1), 5000);
  }
  function move(step) { show(step); schedule(); }
  back.onclick = () => move(-1);
  next.onclick = () => move(1);
  pause.onclick = () => { stopped = !stopped; schedule(); };
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { stopped = motion.matches; schedule(); });
  pause.parentElement.hidden = false;
  show(0);
  schedule();
})();

(() => {
  const bar = document.querySelector('.rede');
  const button = bar.querySelector('button');
  const track = bar.querySelector('ul');
  const clone = track.cloneNode(true);
  clone.setAttribute('aria-hidden','true');
  track.after(clone);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function setPaused(paused) {
    bar.classList.toggle('pausa', paused);
    button.textContent = paused ? 'Iniciar' : 'Pausar';
    button.setAttribute('aria-label', button.textContent + ' faixa de parceiros');
  }
  button.onclick = () => setPaused(!bar.classList.contains('pausa'));
  button.hidden = false;
  setPaused(motion.matches);
  motion.addEventListener('change', () => setPaused(motion.matches));
  bar.classList.add('ativa');
})();
