const form = document.getElementById('searchForm');
const input = document.getElementById('searchInput');
const results = document.getElementById('results');
const loading = document.getElementById('loading');
const error = document.getElementById('error');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const query = input.value.trim().toLowerCase();
  if (!query) return;

  // Reset states
  results.innerHTML = '';
  error.hidden = true;
  loading.hidden = false;

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    loading.hidden = true;

    if (!data.meals || data.meals.length === 0) {
      error.textContent = `No se encontraron recetas para "${query}". Intenta otro término en inglés.`;
      error.hidden = false;
      return;
    }

    results.innerHTML = data.meals
      .map(
        (meal) => `
        <div class="recipe-card">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
          <div class="info">
            <h3>${meal.strMeal}</h3>
            <span class="type">${meal.strCategory || 'Receta'}</span>
            <a href="${meal.strSource}" target="_blank" rel="noopener">
              Ver fuente <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      `
      )
      .join('');
  } catch (err) {
    loading.hidden = true;
    error.textContent = 'Error de conexión. Verifica tu internet e intenta de nuevo.';
    error.hidden = false;
  }
});   
