(() => {
  // Antes e depois: arrastar em qualquer ponto da foto, ou usar as setas do teclado.
  const wash = document.querySelector('.wash');
  const pic = wash.querySelector('.wash__pic');
  const range = wash.querySelector('.wash__range');
  const show = (v) => { wash.classList.add('is-held'); wash.style.setProperty('--p', `${v}%`); };
  const at = (e) => {
    const r = pic.getBoundingClientRect();
    const v = Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
    range.value = v;
    show(v);
  };
  let held = false;
  pic.addEventListener('pointerdown', (e) => { held = true; pic.setPointerCapture(e.pointerId); at(e); });
  pic.addEventListener('pointermove', (e) => { if (held) at(e); });
  ['pointerup', 'pointercancel'].forEach((n) => pic.addEventListener(n, () => { held = false; }));
  range.addEventListener('input', () => show(range.value));

  // Mensagem do WhatsApp
  const form = document.querySelector('.yours__in');
  const msg = form.querySelector('#msg');
  const write = () => { msg.value = `Olá, DH! ${form.elements.p.value} Vocês têm horário ${form.elements.h.value}?`; };
  form.addEventListener('change', (e) => { if (e.target.type === 'radio') write(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    window.open(`${form.action}?text=${encodeURIComponent(msg.value.trim() || msg.defaultValue)}`, '_blank', 'noopener');
  });
  write();

  // Marca o dia de hoje no horário (Pernambuco, UTC-3).
  const hoje = String(new Date(Date.now() - 3 * 36e5).getUTCDay());
  document.querySelectorAll('.hours tr').forEach((tr) => {
    if (!tr.dataset.d.split(' ').includes(hoje)) return;
    tr.classList.add('is-today');
    tr.firstElementChild.append(' (hoje)');
  });
})();
