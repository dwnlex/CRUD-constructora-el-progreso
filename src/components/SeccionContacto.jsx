import { empresa } from '../data/siteData';
import SectionTitle from './SectionTitle';
import FormularioContacto from './FormularioContacto';
import styles from './SeccionContacto.module.css';

function InfoItem({ icon, label, value, href }) {
  const content = href
    ? <a href={href} target="_blank" rel="noopener noreferrer">{value}</a>
    : <span>{value}</span>;
  return (
    <li className={styles.infoItem}>
      <span className={styles.infoIcon} aria-hidden="true">{icon}</span>
      <div>
        <span className={styles.infoLabel}>{label}</span>
        {content}
      </div>
    </li>
  );
}

export default function SeccionContacto() {
  return (
    <section id="contacto" className={styles.section}>
      <SectionTitle subtitle="Estamos listos para ayudarte a encontrar tu próxima inversión">
        Contáctanos
      </SectionTitle>

      <div className={styles.layout}>
        {/* Info de contacto */}
        <aside className={styles.info}>
          <h3 className={styles.infoTitle}>Información de contacto</h3>
          <ul className={styles.infoList} role="list">
            <InfoItem icon="📍" label="Dirección" value={empresa.direccion} />
            <InfoItem icon="📞" label="Teléfono"  value={empresa.telefono}  href={`tel:${empresa.telefono}`} />
            <InfoItem icon="✉️" label="Email"     value={empresa.email}     href={`mailto:${empresa.email}`} />
          </ul>
        </aside>

        {/* Formulario */}
        <div className={styles.formWrapper}>
          <FormularioContacto />
        </div>
      </div>
    </section>
  );
}
