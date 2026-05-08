import { useState, useMemo, useCallback } from "react";

function useFilter(items = []) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(items.map((item) => item.strCategory).filter(Boolean))];
    return cats.sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.strMeal
        ?.toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || item.strCategory === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, search, activeCategory]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleCategory = useCallback((cat) => {
    setActiveCategory(cat);
  }, []);

  const clearFilters = useCallback(() => {
    setSearch("");
    setActiveCategory("All");
  }, []);

  return {
    search,
    activeCategory,
    categories,
    filtered,
    handleSearch,
    handleCategory,
    clearFilters,
  };
}

export default useFilter;