import { useId, useMemo, useState } from 'react';
import { propiedadesEnVenta as seedPropiedades } from '../data/siteData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatearPrecio } from '../utils/formato';
import SectionTitle from './SectionTitle';
import EstadoBadge from './EstadoBadge';
import Modal from './Modal';
import FormularioPropiedad from './FormularioPropiedad';
import ConfirmDialog from './ConfirmDialog';
import styles from './SeccionVenta.module.css';

const STORAGE_KEY = 'cep:propiedadesEnVenta:v1';

function nextId(lista) {
  return lista.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;
}

export default function SeccionVenta() {
  const [propiedades, setPropiedades] = useLocalStorage(STORAGE_KEY, seedPropiedades);
  const [modal, setModal] = useState({ tipo: null, propiedad: null });
  const formTitleId = useId();
  const confirmTitleId = useId();

  const lista = useMemo(() => propiedades ?? [], [propiedades]);

  function abrirAgregar() {
    setModal({ tipo: 'form', propiedad: null });
  }

  function abrirEditar(propiedad) {
    setModal({ tipo: 'form', propiedad });
  }

  function abrirEliminar(propiedad) {
    setModal({ tipo: 'confirm', propiedad });
  }

  function cerrarModal() {
    setModal({ tipo: null, propiedad: null });
  }

  function guardarPropiedad(datos) {
    setPropiedades((prev) => {
      const actual = prev ?? [];
      if (modal.propiedad?.id) {
        return actual.map((p) =>
          p.id === modal.propiedad.id ? { ...p, ...datos } : p
        );
      }
      return [...actual, { id: nextId(actual), ...datos }];
    });
    cerrarModal();
  }

  function eliminarPropiedad() {
    if (!modal.propiedad?.id) return;
    setPropiedades((prev) => (prev ?? []).filter((p) => p.id !== modal.propiedad.id));
    cerrarModal();
  }

  return (
    <section id="venta" className={styles.section}>
      <div className={styles.headerRow}>
        <SectionTitle subtitle="Consulta disponibilidad y precios de nuestros proyectos">
          Proyectos en Venta
        </SectionTitle>
        <button
          type="button"
          onClick={abrirAgregar}
          className={styles.btnAdd}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          Agregar proyecto
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table} aria-label="Tabla de proyectos en venta">
          <thead>
            <tr>
              <th scope="col">Proyecto</th>
              <th scope="col">Ubicación</th>
              <th scope="col">Precio (USD)</th>
              <th scope="col">Estado</th>
              <th scope="col" className={styles.colAcciones}>
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.empty}>
                  No hay proyectos registrados. Use “Agregar proyecto” para crear uno.
                </td>
              </tr>
            ) : (
              lista.map((propiedad) => {
                const { id, proyecto, ubicacion, precio, estado } = propiedad;
                return (
                  <tr key={id}>
                    <td data-label="Proyecto" className={styles.proyectoNombre}>{proyecto}</td>
                    <td data-label="Ubicación" className={styles.ubicacion}>{ubicacion}</td>
                    <td data-label="Precio (USD)" className={styles.precio}>
                      {formatearPrecio(precio)}
                    </td>
                    <td data-label="Estado">
                      <EstadoBadge estado={estado} />
                    </td>
                    <td data-label="Acciones" className={styles.acciones}>
                      <div className={styles.accionesGroup}>
                        <button
                          type="button"
                          onClick={() => abrirEditar(propiedad)}
                          className={`${styles.iconBtn} ${styles.iconBtnEdit}`}
                          aria-label={`Editar ${proyecto}`}
                          title="Editar"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                              strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                              strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => abrirEliminar(propiedad)}
                          className={`${styles.iconBtn} ${styles.iconBtnDelete}`}
                          aria-label={`Eliminar ${proyecto}`}
                          title="Eliminar"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                              strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"
                              strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 11v6M14 11v6" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={modal.tipo === 'form'}
        onClose={cerrarModal}
        labelledBy={formTitleId}
      >
        <FormularioPropiedad
          key={modal.propiedad?.id ?? 'nuevo'}
          propiedadInicial={modal.propiedad}
          onSubmit={guardarPropiedad}
          onCancel={cerrarModal}
          titleId={formTitleId}
        />
      </Modal>

      <Modal
        open={modal.tipo === 'confirm'}
        onClose={cerrarModal}
        labelledBy={confirmTitleId}
      >
        <ConfirmDialog
          titleId={confirmTitleId}
          title="Eliminar proyecto"
          message={
            modal.propiedad
              ? `¿Seguro que deseas eliminar “${modal.propiedad.proyecto}”? Esta acción no se puede deshacer.`
              : ''
          }
          confirmLabel="Eliminar"
          cancelLabel="Cancelar"
          onConfirm={eliminarPropiedad}
          onCancel={cerrarModal}
        />
      </Modal>
    </section>
  );
}
