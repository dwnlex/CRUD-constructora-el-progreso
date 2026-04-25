import { empresa } from '../data/siteData';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          &copy; {empresa.anio} {empresa.nombre}. Todos los derechos reservados.
        </p>
        <address className={styles.contact}>
          <span>📍 {empresa.direccion}</span>
          <a href={`tel:${empresa.telefono}`}>{empresa.telefono}</a>
        </address>
      </div>
    </footer>
  );
}
