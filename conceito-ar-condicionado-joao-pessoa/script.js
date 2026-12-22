const form = document.querySelector('.ask form');
const P = {
  filtro: 'Meu ar está com o vento fraco.',
  turbina: 'Meu ar está fazendo barulho.',
  serpentina: 'Meu ar não está gelando.',
  bandeja: 'Meu ar está pingando água.',
  novo: 'Quero instalar um ar.'
};
const update = (e) => {
  if (e && e.target.name === 'text') return;
  form.elements.text.value = `Olá, Conceito! ${P[form.elements.p.value]} Podem me ajudar?`;
};
form.addEventListener('change', update);
document.querySelectorAll('.pin').forEach((pin) => pin.addEventListener('click', () => {
  form.elements.p.value = pin.dataset.p;
  update();
}));
update();
