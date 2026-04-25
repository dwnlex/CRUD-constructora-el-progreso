import { proyectos } from '../data/siteData';
import SectionTitle from './SectionTitle';
import ProyectoCard from './ProyectoCard';
import styles from './SeccionProyectos.module.css';

export default function SeccionProyectos() {
  return (
    <section id="proyectos" className={styles.section}>
      <SectionTitle subtitle="Conoce nuestros desarrollos inmobiliarios en Cali">
        Proyectos
      </SectionTitle>

      <div className={styles.grid}>
        {proyectos.map(proyecto => (
          <ProyectoCard key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
}
