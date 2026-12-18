"use client";

import { createContext, useContext, useEffect, useState } from "react";

const SearchContext = createContext(null);

export function useRecipeSearch() {
  const search = useContext(SearchContext);

  if (!search) {
    throw new Error("useRecipeSearch must be used inside RecherchepetitPlats");
  }

  return search;
}

export function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function matchesRecipeSearch(
  recipe,
  normalizedQuery,
  includeOtherFields = false
) {
  const fields = [
    recipe.name,
    recipe.description,
    ...recipe.ingredients.map((item) => item.ingredient),
    ...(includeOtherFields ? [recipe.appliance, ...recipe.ustensils] : []),
  ];

  return fields.some((field) =>
    normalizeSearchText(field).includes(normalizedQuery)
  );
}

export default function RecherchepetitPlats({ children }) {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearchInput, setDebouncedSearchInput] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState("");

  useEffect(() => {
    const timeout = setTimeout(
      () => setDebouncedSearchInput(searchInput),
      300
    );
    return () => clearTimeout(timeout);
  }, [searchInput]);

  const searchQuery = selectedRecipe || debouncedSearchInput;

  return (
    <SearchContext.Provider
      value={{
        searchInput,
        setSearchInput,
        searchQuery,
        selectedRecipe,
        setSelectedRecipe,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}