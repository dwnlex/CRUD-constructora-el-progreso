import { empresa } from '../data/siteData';
import styles from './Header.module.css';

/* Logo SVG inline: edificio geométrico minimalista */
function LogoIcon() {
  return (
    <svg
      width="56" height="56" viewBox="0 0 40 40"
      fill="none" aria-hidden="true"
      className={styles.logoIcon}
    >
      {/* Base */}
      <rect x="4" y="28" width="32" height="4" fill="currentColor" opacity="0.4" rx="1" />
      {/* Torre principal */}
      <rect x="14" y="8" width="12" height="20" fill="currentColor" rx="1" />
      {/* Torre lateral izquierda */}
      <rect x="4" y="16" width="8" height="12" fill="currentColor" opacity="0.6" rx="1" />
      {/* Torre lateral derecha */}
      <rect x="28" y="20" width="8" height="8" fill="currentColor" opacity="0.6" rx="1" />
      {/* Ventanas torre principal */}
      <rect x="17" y="12" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
      <rect x="20.5" y="12" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
      <rect x="17" y="17" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
      <rect x="20.5" y="17" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
      <rect x="17" y="22" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
      <rect x="20.5" y="22" width="2.5" height="3" fill="var(--color-accent)" rx="0.5" />
    </svg>
  );
}

export default function Header() {
  return (
    <header id="inicio" className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo}>
          <LogoIcon />
          <div>
            <span className={styles.nombre}>{empresa.nombre}</span>
            <span className={styles.eslogan}>{empresa.eslogan}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
