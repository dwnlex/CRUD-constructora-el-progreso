import styles from './SectionTitle.module.css';

/**
 * Título de sección reutilizable
 * @param {string} children - Texto del título
 * @param {string} subtitle  - Subtítulo opcional
 */
export default function SectionTitle({ children, subtitle }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{children}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <span className={styles.rule} aria-hidden="true" />
    </div>
  );
}
