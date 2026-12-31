// Pronto: monta a mensagem do WhatsApp. No HTML, cada opção traz o seu trecho em data-m, e um toque em [data-escolhe="id"] marca a opção de mesmo id.
const form = document.querySelector('form[data-abre]');
const montar = (e) => {
  if (e && e.target.name === 'text') return;
  const partes = [...form.querySelectorAll('input.opt:checked')].map((i) => i.dataset.m);
  form.elements.text.value = [form.dataset.abre, ...partes, form.dataset.fecha].filter(Boolean).join(' ');
};
form.addEventListener('change', montar);
document.querySelectorAll('[data-escolhe]').forEach((b) => b.addEventListener('click', () => {
  document.getElementById(b.dataset.escolhe).checked = true;
  montar();
}));
montar();
