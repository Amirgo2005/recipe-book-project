import { useContext, useCallback } from "react";
import { Link } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";

function Favorites() {
  const { favorites, removeFromFavorites } = useContext(RecipeContext);

  const handleRemove = useCallback(
    (id) => removeFromFavorites(id),
    [removeFromFavorites]
  );

  if (favorites.length === 0) {
    return (
      <div className="container">
        <div className="page-header">
          <div className="page-header-left">
            <h1>My <em>Favourites</em></h1>
            <p>Recipes you've saved</p>
          </div>
        </div>
        <div className="empty-state">
          <span className="empty-state-icon">🤍</span>
          <h3>No favourites yet</h3>
          <p>Start exploring recipes and save the ones you love!</p>
          <br />
          <Link to="/" className="btn-primary btn" style={{ width: "fit-content", marginTop: 8 }}>
            Browse Recipes →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-header-left">
          <h1>My <em>Favourites</em></h1>
          <p>{favorites.length} saved recipe{favorites.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="fav-grid">
        {favorites.map((recipe) => (
          <div className="fav-item" key={recipe.idMeal}>
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <div className="fav-item-info">
              <h3>{recipe.strMeal}</h3>
              <p>{recipe.strCategory}{recipe.strArea ? ` · ${recipe.strArea}` : ""}</p>
            </div>
            <div className="fav-item-actions">
              <Link to={`/recipe/${recipe.idMeal}`} className="btn-ghost btn">
                View
              </Link>
              <button
                className="btn-danger"
                onClick={() => handleRemove(recipe.idMeal)}
                title="Remove from favourites"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;