import { createContext, useCallback, useMemo } from "react";
import useFetch from "../hooks/useFetch";
import useLocalStorage from "../hooks/useLocalStorage";

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const { data, loading, error } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );

  const [favorites, setFavorites] = useLocalStorage("recipe-favorites", []);
  const [customRecipes, setCustomRecipes] = useLocalStorage("custom-recipes", []);

  const recipes = useMemo(() => {
    const apiMeals = data?.meals || [];
    return [...customRecipes, ...apiMeals];
  }, [data, customRecipes]);

  const addToFavorites = useCallback(
    (recipe) => {
      setFavorites((prev) => {
        if (prev.find((r) => r.idMeal === recipe.idMeal)) return prev;
        return [...prev, recipe];
      });
    },
    [setFavorites]
  );

  const removeFromFavorites = useCallback(
    (id) => {
      setFavorites((prev) => prev.filter((r) => r.idMeal !== id));
    },
    [setFavorites]
  );

  const isFavorite = useCallback(
    (id) => favorites.some((r) => r.idMeal === id),
    [favorites]
  );

  const addCustomRecipe = useCallback(
    (recipe) => {
      const newRecipe = {
        ...recipe,
        idMeal: `custom-${Date.now()}`,
        isCustom: true,
      };
      setCustomRecipes((prev) => [newRecipe, ...prev]);
      return newRecipe;
    },
    [setCustomRecipes]
  );

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        loading,
        error,
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        addCustomRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};