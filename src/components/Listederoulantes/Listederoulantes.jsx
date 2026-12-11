import Select from "react-select";
import recipes from "../../data/recipes.json";
import styles from "./Listederoulantes.module.css";

const makeOptions = (values) =>
  [...new Set(values)]
    .sort()
    .map((value) => ({ value, label: value }));

const ingredients = makeOptions(
  recipes.flatMap((recipe) => recipe.ingredients.map((item) => item.ingredient))
);
const appliances = makeOptions(recipes.map((recipe) => recipe.appliance));
const utensils = makeOptions(recipes.flatMap((recipe) => recipe.ustensils));

function FilterSelect({ name, label, options, filters, onChange }) {
  const selected = filters[name];

  return (
    <div className={styles.filterGroup}>
      <Select
        aria-label={`Filtrer par ${label.toLowerCase()}`}
        className={styles.select}
        classNamePrefix="recipeSelect"
        inputId={`${name}-search`}
        instanceId={name}
        isSearchable
        options={options}
        onChange={(option) => onChange(name, option ? option.value : "")}
        placeholder={label}
        value={options.find((option) => option.value === selected) || null}
      />
      {selected && (
        <button
          className={styles.selection}
          onClick={() => onChange(name, "")}
          type="button"
          aria-label={`Supprimer ${selected}`}
        >
          {selected} <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

export default function Listederoulantes({ filters, onChange, recipeCount }) {
  return (
    <section className={styles.filters}>
      <FilterSelect
        name="ingredient"
        label="Ingrédients"
        options={ingredients}
        filters={filters}
        onChange={onChange}
      />
      <FilterSelect
        name="appliance"
        label="Appareils"
        options={appliances}
        filters={filters}
        onChange={onChange}
      />
      <FilterSelect
        name="utensil"
        label="Ustensiles"
        options={utensils}
        filters={filters}
        onChange={onChange}
      />
      <strong>
        {recipeCount} {recipeCount === 1 ? "recette" : "recettes"}
      </strong>
    </section>
  );
}
