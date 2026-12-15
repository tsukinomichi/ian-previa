(() => {
  const list = document.getElementById('fila-ian');
  const nav = document.querySelector('.fila-nav');
  const [prev,next] = nav.querySelectorAll('button');
  const label = nav.querySelector('span');
  const cards = [...list.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cols = () => Number(getComputedStyle(list).getPropertyValue('--cols'));
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const start = () => Math.round(list.scrollLeft / step());
  function update(){
    const n = start();
    label.textContent = (n+1)+'–'+(n+cols())+' de '+cards.length;
  }
  function move(dir){
    const n = start(), last = cards.length - cols();
    const target = dir > 0 ? (n >= last ? 0 : Math.min(last,n+cols())) :
      (n <= 0 ? last : Math.max(0,n-cols()));
    list.scrollTo({left:target*step(),behavior:reduced.matches?'instant':'smooth'});
  }
  nav.hidden = false;
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  list.addEventListener('keydown', e => {
    if(e.target !== list || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move(e.key === 'ArrowLeft' ? -1 : 1);
  });
  let pending;
  list.addEventListener('scroll', () => {
    clearTimeout(pending);
    pending = setTimeout(update,100);
  });
  new ResizeObserver(update).observe(list);
  update();
})();
