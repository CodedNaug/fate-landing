// Simple carousel
(function(){
  const root = document.querySelector('[data-carousel]');
  if(!root) return;
  const track = root.querySelector('.carousel__track');
  const items = Array.from(root.querySelectorAll('.carousel__item'));
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');

  let idx = 0;
  function update(){
    const el = items[idx];
    const w = el.getBoundingClientRect().width + 32; // include margin
    track.style.transform = `translateX(${-idx * w}px)`;
  }
  function go(delta){
    idx = (idx + delta + items.length) % items.length;
    update();
  }
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  window.addEventListener('resize', update);
  update();
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
