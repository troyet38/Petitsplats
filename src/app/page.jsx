"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Listederoulantes from "../components/Listederoulantes/Listederoulantes";
import PetitplatCard from "../components/PetitplatCard/PetitplatCard";
import recipes from "../data/recipes.json";
import "./Designviews/styles.css";

export default function Home() {
  const [filters, setFilters] = useState({
    ingredient: "",
    appliance: "",
    utensil: "",
  });

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  const visibleRecipes = recipes.filter(
    (recipe) =>
      (!filters.ingredient ||
        recipe.ingredients.some(
          (item) =>
            item.ingredient.toLowerCase() === filters.ingredient.toLowerCase()
        )) &&
      (!filters.appliance ||
        recipe.appliance.toLowerCase() === filters.appliance.toLowerCase()) &&
      (!filters.utensil ||
        recipe.ustensils.some(
          (item) => item.toLowerCase() === filters.utensil.toLowerCase()
        ))
  );

  return (
    <main className={styles.page}>
      <Listederoulantes
        filters={filters}
        onChange={updateFilter}
        recipeCount={visibleRecipes.length}
      />
      <section className={styles.cards}>
        {visibleRecipes.map((recipe) => (
          <PetitplatCard key={recipe.id} {...recipe} />
        ))}
      </section>
    </main>
  );
}
