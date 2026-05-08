import { useParams, Link } from "react-router-dom";
import { useContext, useCallback } from "react";
import { RecipeContext } from "../context/RecipeContext";

function RecipeDetails() {
  const { id } = useParams();
  const { recipes, addToFavorites, removeFromFavorites, isFavorite } =
    useContext(RecipeContext);

  const recipe = recipes.find((r) => r.idMeal === id);
  const fav = recipe ? isFavorite(recipe.idMeal) : false;

  const handleFavToggle = useCallback(() => {
    if (!recipe) return;
    fav ? removeFromFavorites(recipe.idMeal) : addToFavorites(recipe);
  }, [recipe, fav, addToFavorites, removeFromFavorites]);

  if (!recipe) {
    return (
      <div className="container">
        <Link to="/" className="back-link">← Back to recipes</Link>
        <div className="empty-state">
          <span className="empty-state-icon">🔍</span>
          <h3>Recipe not found</h3>
          <p>This recipe doesn't exist or may have been removed.</p>
        </div>
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ ingredient: ing.trim(), measure: measure?.trim() || "" });
    }
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to recipes</Link>

      <div className="recipe-detail-hero">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        <div className="recipe-detail-hero-overlay">
          <div className="recipe-detail-hero-content">
            <h1>{recipe.strMeal}</h1>
            <div className="recipe-meta">
              {recipe.strCategory && (
                <span className="recipe-meta-tag">{recipe.strCategory}</span>
              )}
              {recipe.strArea && (
                <span className="recipe-meta-tag">🌍 {recipe.strArea}</span>
              )}
              {recipe.isCustom && (
                <span className="recipe-meta-tag">✦ My Recipe</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 32 }}>
        <button
          className={fav ? "btn-primary btn" : "btn-outline btn"}
          style={{ padding: "12px 28px" }}
          onClick={handleFavToggle}
        >
          {fav ? "♥ Saved to Favourites" : "♡ Add to Favourites"}
        </button>
      </div>

      <div className="recipe-detail-body">
        {ingredients.length > 0 && (
          <div className="recipe-detail-sidebar">
            <h3>Ingredients</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {ingredients.map(({ ingredient, measure }, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 0",
                    borderBottom: "1px solid var(--border)",
                    fontSize: "0.9rem",
                  }}
                >
                  <span style={{ color: "var(--brown)", fontWeight: 500 }}>
                    {ingredient}
                  </span>
                  <span style={{ color: "var(--gray)", fontWeight: 300 }}>
                    {measure}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="recipe-detail-main">
          <h2>Instructions</h2>
          {recipe.strInstructions?.split(/\r?\n/).filter(Boolean).map((para, i) => (
            <p className="recipe-instructions" key={i} style={{ marginBottom: 16 }}>
              {para}
            </p>
          ))}

          {recipe.strYoutube && (
            <div style={{ marginTop: 32 }}>
              <h3 style={{ marginBottom: 16, fontSize: "1.3rem" }}>Video</h3>
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn"
                style={{ width: "fit-content", padding: "12px 24px" }}
              >
                ▶ Watch on YouTube
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;