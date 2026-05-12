/* archivo.js — filtros y poemas expandibles */

// FILTROS cuentos
const filtros = document.querySelectorAll('.filtro-btn');
const tarjetas = document.querySelectorAll('.texto-card[data-tipo]');

filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tipo = btn.dataset.filtro;
    tarjetas.forEach(t => {
      if (tipo === 'todo' || t.dataset.tipo === tipo) {
        t.style.display = '';
      } else {
        t.style.display = 'none';
      }
    });
  });
});

// EXPANDIR poemas
const expandBtns = document.querySelectorAll('.poema-expandir');
expandBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const poema = btn.closest('.poema-item');
    const expandido = poema.classList.toggle('expandido');
    btn.textContent = expandido ? 'cerrar ↑' : 'leer completo ↓';
  });
});
