// Filtros por marca
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.product-card');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');

let currentFilter = 'all';
let currentSearch = '';

function applyFilters() {
  let visible = 0;
  cards.forEach(card => {
    const brand = card.dataset.brand;
    const name  = card.dataset.name;
    const matchFilter = currentFilter === 'all' || brand === currentFilter;
    const matchSearch = name.includes(currentSearch.toLowerCase());
    if (matchFilter && matchSearch) {
      card.classList.remove('hidden');
      visible++;
    } else {
      card.classList.add('hidden');
    }
  });
  noResults.classList.toggle('visible', visible === 0);
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener('input', () => {
  currentSearch = searchInput.value.trim();
  applyFilters();
});

// Imágenes: muestra foto si existe en assets/images; si no, icono de marca
document.querySelectorAll('.product-img').forEach(img => {
  const showLoaded = () => img.classList.add('loaded');
  const hideLoaded = () => img.classList.remove('loaded');

  img.addEventListener('load', () => {
    if (img.naturalWidth > 0) showLoaded();
    else hideLoaded();
  });
  img.addEventListener('error', hideLoaded);

  if (img.complete) {
    if (img.naturalWidth > 0) showLoaded();
    else hideLoaded();
  }
});

// Smooth scroll para el botón "Ver Catálogo"
document.querySelectorAll('a[href="#catalogo"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });
});
