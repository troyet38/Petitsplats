'use client';

import { usePathname } from 'next/navigation';
import styles from "./Header.module.css"

export default function Header() {
  const pathname = usePathname();
  const headerStyle = pathname === '/' ? styles.home : styles.petitplat;

  return (
    <header className={`${styles.header} ${headerStyle}`}>
      <img className={styles.logo} src="/image/recettes/Lespetitsplats.png" alt="Les Petits Plats" />
      {pathname === '/' && (
        <div className={styles.homeContent}>
          <h1>Découvrez nos recettes du quotidien, simples et délicieuses.</h1>
          <label className={styles.searchBar}>
            <input
              type="search"
              aria-label="Rechercher une recette,un ingrédient,..."
              placeholder="Rechercher une recette,un ingrédient,..."
            />
            <img src="/image/recettes/Loop.png" alt="" aria-hidden="true" />
          </label>
        </div>
      )}
    </header>
  );
} 