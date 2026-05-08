const BASE = "https://www.themealdb.com/api/json/v1/1";

export const mealService = {
  searchByName: (name = "") =>
    fetch(`${BASE}/search.php?s=${encodeURIComponent(name)}`).then((r) => r.json()),

  getById: (id) =>
    fetch(`${BASE}/lookup.php?i=${id}`).then((r) => r.json()),

  getByCategory: (category) =>
    fetch(`${BASE}/filter.php?c=${encodeURIComponent(category)}`).then((r) => r.json()),

  getCategories: () =>
    fetch(`${BASE}/categories.php`).then((r) => r.json()),
};