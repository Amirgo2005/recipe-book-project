import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";

const MOCK_RECIPE = {
  idMeal: "123",
  strMeal: "Test Pasta",
  strCategory: "Pasta",
  strArea: "Italian",
  strMealThumb: "https://example.com/img.jpg",
};

const renderCard = (props = {}) =>
  render(
    <MemoryRouter>
      <RecipeCard
        recipe={MOCK_RECIPE}
        isFav={false}
        onFavToggle={jest.fn()}
        {...props}
      />
    </MemoryRouter>
  );

describe("RecipeCard", () => {
  it("renders recipe name", () => {
    renderCard();
    expect(screen.getByText("Test Pasta")).toBeInTheDocument();
  });

  it("renders category badge", () => {
    renderCard();
    expect(screen.getByText("Pasta")).toBeInTheDocument();
  });

  it("renders area", () => {
    renderCard();
    expect(screen.getByText(/Italian/)).toBeInTheDocument();
  });

  it("shows unfilled heart when not favourite", () => {
    renderCard({ isFav: false });
    expect(screen.getByTitle("Add to favourites")).toBeInTheDocument();
  });

  it("shows filled heart when favourite", () => {
    renderCard({ isFav: true });
    expect(screen.getByTitle("Remove from favourites")).toBeInTheDocument();
  });

  it("calls onFavToggle when heart button clicked", () => {
    const onFavToggle = jest.fn();
    renderCard({ onFavToggle });
    fireEvent.click(screen.getByTitle("Add to favourites"));
    expect(onFavToggle).toHaveBeenCalledWith(MOCK_RECIPE);
  });

  it("renders details link", () => {
    renderCard();
    expect(screen.getByText("Details →")).toBeInTheDocument();
  });
});