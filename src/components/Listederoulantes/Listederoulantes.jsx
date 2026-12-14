"use client";

import { useState } from "react";
import Select from "react-select";
import styles from "./Listederoulantes.module.css";

const normalizeTag = (tag) => tag.trim().toLocaleLowerCase("fr");

const filterGroups = [
  {
    name: "ingredient",
    label: "Ingrédients",
    getTags: (recipes) =>
      recipes.flatMap((recipe) =>
        recipe.ingredients.map((item) => item.ingredient)
      ),
  },
  {
    name: "appliance",
    label: "Appareils",
    getTags: (recipes) => recipes.map((recipe) => recipe.appliance),
  },
  {
    name: "utensil",
    label: "Ustensiles",
    getTags: (recipes) => recipes.flatMap((recipe) => recipe.ustensils),
  },
];

function makeOptions(tags, selectedTags) {
  const selected = new Set(selectedTags.map(normalizeTag));
  const uniqueTags = new Map(
    tags.map((tag) => [normalizeTag(tag), tag.trim()])
  );

  return [...uniqueTags.entries()]
    .filter(([normalizedTag]) => normalizedTag && !selected.has(normalizedTag))
    .map(([, tag]) => ({ value: tag, label: tag }))
    .sort((first, second) => first.label.localeCompare(second.label, "fr"));
}

function FilterSelect({ name, label, tags, selectedTags, onSelect, onRemove }) {
  const [searchValue, setSearchValue] = useState("");
  const options = makeOptions(tags, selectedTags);

  return (
    <div className={styles.filterGroup}>
      <Select
        aria-label={`Filtrer par ${label.toLowerCase()}`}
        className={styles.select}
        classNamePrefix="recipeSelect"
        inputId={`${name}-search`}
        instanceId={name}
        inputValue={searchValue}
        isSearchable
        noOptionsMessage={() => "Aucun tag disponible"}
        options={options}
        onChange={(option) => {
          if (option) {
            onSelect(name, option.value);
            setSearchValue("");
          }
        }}
        onInputChange={(value) => {
          setSearchValue(value);
          return value;
        }}
        placeholder={label}
        value={null}
      />
      {selectedTags.length > 0 && (
        <div className={styles.selectedTags}>
          {selectedTags.map((tag) => (
            <button
              className={styles.selection}
              key={tag}
              onClick={() => onRemove(name, tag)}
              type="button"
              aria-label={`Supprimer ${tag}`}
            >
              {tag} <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Listederoulantes({
  filters,
  onSelect,
  onRemove,
  recipes,
  recipeCount,
}) {
  return (
    <section className={styles.filters}>
      {filterGroups.map(({ name, label, getTags }) => (
        <FilterSelect
          key={name}
          name={name}
          label={label}
          tags={getTags(recipes)}
          selectedTags={filters[name]}
          onSelect={onSelect}
          onRemove={onRemove}
        />
      ))}
      <strong>
        {recipeCount} {recipeCount === 1 ? "recette" : "recettes"}
      </strong>
    </section>
  );
}
