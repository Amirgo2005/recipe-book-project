import { useContext, useCallback } from "react";
import { RecipeContext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";
import SkeletonCard from "../components/SkeletonCard";
import useFilter from "../hooks/useFilter";

function Home() {
  const { recipes, loading, error, addToFavorites, removeFromFavorites, isFavorite } =
    useContext(RecipeContext);

  const { search, activeCategory, categories, filtered, handleSearch, handleCategory } =
    useFilter(recipes);

  const handleFavToggle = useCallback(
    (recipe) => {
      if (isFavorite(recipe.idMeal)) {
        removeFromFavorites(recipe.idMeal);
      } else {
        addToFavorites(recipe);
      }
    },
    [isFavorite, addToFavorites, removeFromFavorites]
  );

  if (error) {
    return (
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon">⚠️</span>
          <h3>Failed to load recipes</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Discover <em>Recipes</em></h1>
          <p>
            {loading ? "Loading..." : `${filtered.length} of ${recipes.length} recipes`}
          </p>
        </div>
        <div className="page-header-right">
          <div className="search-bar">
            <span className="search-bar-icon">🔍</span>
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={handleSearch}
            />
          </div>
        </div>
      </div>

      {!loading && categories.length > 1 && (
        <div className="filter-tags">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tag ${activeCategory === cat ? "active" : ""}`}
              onClick={() => handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="loading-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">🍽️</span>
          <h3>No recipes found</h3>
          <p>Try a different search term or category</p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((recipe, i) => (
            <div key={recipe.idMeal} style={{ animationDelay: `${Math.min(i * 0.04, 0.4)}s` }}>
              <RecipeCard
                recipe={recipe}
                isFav={isFavorite(recipe.idMeal)}
                onFavToggle={handleFavToggle}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;