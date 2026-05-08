import { useContext, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";
import useForm from "../hooks/useForm";
import Toast from "../components/Toast";

const INITIAL = {
  strMeal: "",
  strCategory: "",
  strArea: "",
  strInstructions: "",
  strMealThumb: "",
};

const RULES = {
  strMeal: {
    required: "Recipe name is required",
    minLength: 3,
  },
  strCategory: {
    required: "Category is required",
  },
  strInstructions: {
    required: "Instructions are required",
    minLength: 20,
  },
};

function AddRecipe() {
  const { addCustomRecipe } = useContext(RecipeContext);
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const { values, errors, touched, handleChange, handleBlur, validateAll, reset } =
    useForm(INITIAL, RULES);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!validateAll()) return;

      const recipe = addCustomRecipe({
        ...values,
        strMealThumb:
          values.strMealThumb ||
          "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
      });

      setToast("Recipe added successfully!");
      reset();

      setTimeout(() => navigate(`/recipe/${recipe.idMeal}`), 1800);
    },
    [values, validateAll, addCustomRecipe, reset, navigate]
  );

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Add <em>Recipe</em></h1>
          <p>Share your favourite dish with the world</p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label">Recipe Name *</label>
              <input
                className={`form-input ${touched.strMeal && errors.strMeal ? "error" : ""}`}
                type="text"
                name="strMeal"
                placeholder="e.g. Spaghetti Carbonara"
                value={values.strMeal}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.strMeal && errors.strMeal && (
                <p className="form-error">⚠ {errors.strMeal}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <input
                className={`form-input ${touched.strCategory && errors.strCategory ? "error" : ""}`}
                type="text"
                name="strCategory"
                placeholder="e.g. Pasta, Dessert"
                value={values.strCategory}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.strCategory && errors.strCategory && (
                <p className="form-error">⚠ {errors.strCategory}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Cuisine / Area</label>
              <input
                className="form-input"
                type="text"
                name="strArea"
                placeholder="e.g. Italian, Mexican"
                value={values.strArea}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            <div className="form-group full">
              <label className="form-label">Image URL</label>
              <input
                className="form-input"
                type="text"
                name="strMealThumb"
                placeholder="https://..."
                value={values.strMealThumb}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <p className="form-hint">Leave empty to use a default image</p>
            </div>

            <div className="form-group full">
              <label className="form-label">Instructions *</label>
              <textarea
                className={`form-input ${touched.strInstructions && errors.strInstructions ? "error" : ""}`}
                name="strInstructions"
                placeholder="Describe the cooking steps in detail..."
                value={values.strInstructions}
                onChange={handleChange}
                onBlur={handleBlur}
                rows={5}
              />
              {touched.strInstructions && errors.strInstructions && (
                <p className="form-error">⚠ {errors.strInstructions}</p>
              )}
            </div>
          </div>

          <button type="submit" className="form-submit">
            Add Recipe →
          </button>
        </form>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}

export default AddRecipe;