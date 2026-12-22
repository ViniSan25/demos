const form = document.querySelector('.ask form');
const AR = { caixa: 'Meu ar ainda está na caixa e quero instalar.', parede: 'Meu ar está na parede e precisa de conserto.', teto: 'Meu ar é de teto e precisa de conserto.' };
const update = (e) => {
  if (e && e.target.name === 'text') return;
  form.elements.text.value = `Olá, Júnior! ${AR[form.elements.a.value]} ${form.elements.l.value}`;
};
form.addEventListener('change', update);
update();
