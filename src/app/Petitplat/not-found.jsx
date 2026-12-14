import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.hero} data-not-found-page>
      <div className={styles.message}>
        <h1>404 :-(</h1>
        <p>La page que vous demandez est introuvable.</p>
      </div>
    </section>
  );
}
