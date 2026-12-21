(() => {
  // A frase escolhida vira a mensagem do WhatsApp.
  const form = document.querySelector('.ask form');
  const { s, a } = form.elements;
  const of = form.querySelector('.ask__of');
  const sync = () => { of.textContent = s.value.split(' ').pop(); };
  form.addEventListener('change', sync);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = `Olá, Júnior! Preciso de ${s.value} ${a.value}. Vocês podem me atender?`;
    window.open(`${form.action}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
  sync();

  // Marca o dia de hoje no horário (Amazonas, UTC-4).
  const hoje = String(new Date(Date.now() - 4 * 36e5).getUTCDay());
  document.querySelectorAll('.hours tr').forEach((tr) => {
    if (!tr.dataset.d.split(' ').includes(hoje)) return;
    tr.classList.add('is-today');
    tr.firstElementChild.append(' (hoje)');
  });
})();
