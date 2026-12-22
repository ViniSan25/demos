const form = document.querySelector('.yours__in');
const FIX = { geladeira: 'minha geladeira', 'máquina de lavar': 'minha máquina de lavar', 'geladeira de caminhão': 'a geladeira do meu caminhão' };
const BUY = { geladeira: 'uma geladeira', 'fogão': 'um fogão' };
const update = (e) => {
  if (e && e.target.name === 'text') return;
  const buy = form.elements.m.value === 'compro';
  form.querySelectorAll('[data-fix]').forEach((el) => { el.hidden = buy; });
  form.querySelectorAll('[data-buy]').forEach((el) => { el.hidden = !buy; });
  if (!(buy ? BUY : FIX)[form.elements.i.value]) form.elements.i.value = 'geladeira';
  const item = form.elements.i.value;
  const [a, b] = form.querySelectorAll('.mine__big span');
  a.textContent = buy ? 'Compro' : 'Conserte';
  b.textContent = buy ? BUY[item] : FIX[item];
  form.elements.text.value = buy
    ? `Olá, Dofrio! Quero comprar ${BUY[item]}. O que vocês têm hoje?`
    : `Olá, Dofrio! Preciso consertar ${FIX[item]}. ${form.elements.o.value}`;
  if (e) { const s = form.querySelector('.mine'); s.classList.remove('is-new'); void s.offsetWidth; s.classList.add('is-new'); }
};
form.addEventListener('change', update);
update();
