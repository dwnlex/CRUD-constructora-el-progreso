import styles from './ProyectoCard.module.css';

/**
 * Tarjeta individual de proyecto con imagen y descripción
 */
export default function ProyectoCard({ proyecto }) {
  const { nombre, descripcion, imagen, alt } = proyecto;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={imagen}
          alt={alt}
          className={styles.image}
          loading="lazy"
          width="600"
          height="340"
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.nombre}>{nombre}</h3>
        <p className={styles.descripcion}>{descripcion}</p>
      </div>
    </article>
  );
}
