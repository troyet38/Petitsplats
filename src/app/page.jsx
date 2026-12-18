"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Listederoulantes from "../components/Listederoulantes/Listederoulantes";
import PetitplatCard from "../components/PetitplatCard/PetitplatCard";
import {
  matchesRecipeSearch,
  normalizeSearchText,
  useRecipeSearch,
} from "../components/RecherchepetitPlats/RecherchepetitPlats";
import recipes from "../data/recipes.json";
import "./Designviews/styles.css";

export default function Home() {
  const { searchQuery } = useRecipeSearch();
  const [filters, setFilters] = useState({
    ingredient: [],
    appliance: [],
    utensil: [],
  });

  function addFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: [...current[name], value],
    }));
  }

  function removeFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: current[name].filter((tag) => tag !== value),
    }));
  }

  const normalizedQuery = normalizeSearchText(searchQuery);
  const visibleRecipes = recipes.filter((recipe) => {
    const hasIngredients = filters.ingredient.every((tag) =>
      recipe.ingredients.some(
        (item) =>
          item.ingredient.toLocaleLowerCase("fr") ===
          tag.toLocaleLowerCase("fr")
      )
    );
    const hasAppliances = filters.appliance.every(
      (tag) =>
        recipe.appliance.toLocaleLowerCase("fr") ===
        tag.toLocaleLowerCase("fr")
    );
    const hasUtensils = filters.utensil.every((tag) =>
      recipe.ustensils.some(
        (item) => item.toLocaleLowerCase("fr") === tag.toLocaleLowerCase("fr")
      )
    );
    const matchesSearch =
      normalizedQuery.length < 3 ||
      matchesRecipeSearch(recipe, normalizedQuery, true);

    return hasIngredients && hasAppliances && hasUtensils && matchesSearch;
  });

  return (
    <main className={styles.page}>
      <Listederoulantes
        filters={filters}
        onSelect={addFilter}
        onRemove={removeFilter}
        recipes={visibleRecipes}
        recipeCount={visibleRecipes.length}
      />
      <section
        className={`${styles.cards} ${
          visibleRecipes.length === 1 ? styles.cardsSingle : ""
        }`}
      >
        {visibleRecipes.map((recipe) => (
          <PetitplatCard key={recipe.id} {...recipe} />
        ))}
      </section>
    </main>
  );
}
