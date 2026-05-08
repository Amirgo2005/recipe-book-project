import { renderHook, act } from "@testing-library/react";
import useFilter from "../hooks/useFilter";

const ITEMS = [
  { idMeal: "1", strMeal: "Spaghetti Carbonara", strCategory: "Pasta" },
  { idMeal: "2", strMeal: "Chicken Tikka", strCategory: "Chicken" },
  { idMeal: "3", strMeal: "Beef Lasagne", strCategory: "Pasta" },
  { idMeal: "4", strMeal: "Fish Tacos", strCategory: "Seafood" },
];

describe("useFilter", () => {
  it("returns all items with default state", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    expect(result.current.filtered).toHaveLength(4);
    expect(result.current.activeCategory).toBe("All");
    expect(result.current.search).toBe("");
  });

  it("filters by search term (case insensitive)", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    act(() => {
      result.current.handleSearch({ target: { value: "chicken" } });
    });
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].strMeal).toBe("Chicken Tikka");
  });

  it("filters by category", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    act(() => {
      result.current.handleCategory("Pasta");
    });
    expect(result.current.filtered).toHaveLength(2);
    expect(result.current.filtered.every((r) => r.strCategory === "Pasta")).toBe(true);
  });

  it("combines search and category filter", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    act(() => {
      result.current.handleCategory("Pasta");
      result.current.handleSearch({ target: { value: "lasagne" } });
    });
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].strMeal).toBe("Beef Lasagne");
  });

  it("builds categories list with All first", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    expect(result.current.categories[0]).toBe("All");
    expect(result.current.categories).toContain("Pasta");
    expect(result.current.categories).toContain("Chicken");
  });

  it("clearFilters resets state", () => {
    const { result } = renderHook(() => useFilter(ITEMS));
    act(() => {
      result.current.handleCategory("Pasta");
      result.current.handleSearch({ target: { value: "beef" } });
      result.current.clearFilters();
    });
    expect(result.current.filtered).toHaveLength(4);
    expect(result.current.activeCategory).toBe("All");
    expect(result.current.search).toBe("");
  });
});