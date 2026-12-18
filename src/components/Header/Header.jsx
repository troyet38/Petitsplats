'use client';

import { useState } from "react";
import { usePathname } from 'next/navigation';
import recipes from "../../data/recipes.json";
import styles from "./Header.module.css"
import {
  matchesRecipeSearch,
  normalizeSearchText,
  useRecipeSearch,
} from "../RecherchepetitPlats/RecherchepetitPlats";

export default function Header() {
  const pathname = usePathname();
  const headerStyle = pathname === '/' ? styles.home : styles.petitplat;
  const {
    searchInput,
    setSearchInput,
    searchQuery,
    selectedRecipe,
    setSelectedRecipe,
  } = useRecipeSearch();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const normalizedQuery = normalizeSearchText(searchQuery);
  const canShowSuggestions = showSuggestions && normalizedQuery.length >= 3;
  const suggestions = canShowSuggestions
    ? recipes
        .filter((recipe) => matchesRecipeSearch(recipe, normalizedQuery))
        .slice(0, 8)
    : [];

  return (
    <header className={`${styles.header} ${headerStyle}`}>
      <img className={styles.logo} src="/image/recettes/Lespetitsplats.png" alt="Les Petits Plats" />
      {pathname === '/' && (
        <div className={styles.homeContent}>
          <h1>Découvrez nos recettes du quotidien, simples et délicieuses.</h1>
          <div className={styles.searchContainer}>
            <label className={styles.searchBar}>
              <input
                type="search"
                role="combobox"
                aria-label="Rechercher une recette, un ingrédient ou une description"
                aria-autocomplete="list"
                aria-controls="recipe-suggestions"
                aria-expanded={canShowSuggestions}
                placeholder="Rechercher une recette, un ingrédient,..."
                value={searchInput}
                onChange={(event) => {
                  setSearchInput(event.target.value);
                  setSelectedRecipe("");
                  setShowSuggestions(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setShowSuggestions(false);
                }}
              />
              <img src="/image/recettes/Loop.png" alt="" aria-hidden="true" />
            </label>
            {canShowSuggestions && (
              <div
                className={styles.suggestions}
                id="recipe-suggestions"
                role="listbox"
              >
                {suggestions.length > 0 ? (
                  suggestions.map((recipe) => (
                    <button
                      key={recipe.id}
                      aria-selected={false}
                      onClick={() => {
                        setSearchInput("");
                        setSelectedRecipe(recipe.name);
                        setShowSuggestions(false);
                      }}
                      role="option"
                      type="button"
                    >
                      {recipe.name}
                    </button>
                  ))
                ) : (
                  <div className={styles.noSuggestion}>
                    Aucune recette trouvée
                  </div>
                )}
              </div>
            )}
            {selectedRecipe && (
              <button
                aria-label={`Supprimer ${selectedRecipe}`}
                className={styles.selectedRecipe}
                onClick={() => {
                  setSelectedRecipe("");
                  setSearchInput("");
                }}
                type="button"
              >
                <span>{selectedRecipe}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
} 