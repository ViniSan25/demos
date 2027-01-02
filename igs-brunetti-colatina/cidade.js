// Junta a cidade digitada com o estado escolhido e refaz a mensagem.
const cidade = document.getElementById('cidade');
const porCidade = () => {
  const c = cidade.value.trim();
  document.querySelectorAll('[data-uf]').forEach((i) => { i.dataset.m = c ? `Fica em ${c}, ${i.dataset.uf}.` : `Fica ${i.dataset.uf}.`; });
  montar();
};
cidade.addEventListener('input', porCidade);
porCidade();
