import { memo, useCallback } from "react";
import { Link } from "react-router-dom";

const RecipeCard = memo(function RecipeCard({ recipe, isFav, onFavToggle }) {
  const handleFavClick = useCallback(
    (e) => {
      e.preventDefault();
      onFavToggle(recipe);
    },
    [recipe, onFavToggle]
  );

  return (
    <div className="card">
      <div className="card-image-wrap">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
        <div className="card-image-overlay" />
        <button
          className={`btn-fav ${isFav ? "active" : ""}`}
          onClick={handleFavClick}
          title={isFav ? "Remove from favourites" : "Add to favourites"}
        >
          {isFav ? "♥" : "♡"}
        </button>
        {recipe.isCustom && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "var(--brown)",
              color: "white",
              fontSize: "0.68rem",
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 20,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            My Recipe
          </span>
        )}
      </div>

      <div className="card-body">
        {recipe.strCategory && (
          <span className="card-category">{recipe.strCategory}</span>
        )}
        <h3>{recipe.strMeal}</h3>
        {recipe.strArea && (
          <p className="card-area">🌍 {recipe.strArea}</p>
        )}
        <div className="card-actions">
          <button
            className="btn-primary"
            onClick={(e) => { e.preventDefault(); onFavToggle(recipe); }}
          >
            {isFav ? "♥ Saved" : "♡ Save"}
          </button>
          <Link to={`/recipe/${recipe.idMeal}`} className="btn-outline">
            Details →
          </Link>
        </div>
      </div>
    </div>
  );
});

export default RecipeCard;