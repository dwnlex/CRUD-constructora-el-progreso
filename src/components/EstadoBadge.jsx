import styles from './EstadoBadge.module.css';

/**
 * Badge de estado para propiedades (disponible/vendido)
 */
export default function EstadoBadge({ estado }) {
  return (
    <span className={`${styles.badge} ${styles[estado]}`}>
      {estado === 'disponible' ? 'Disponible' : 'Vendido'}
    </span>
  );
}
