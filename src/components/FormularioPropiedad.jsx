import { useState } from 'react';
import styles from './FormularioPropiedad.module.css';

const ESTADOS_VALIDOS = ['disponible', 'vendido'];

const initialState = {
  proyecto: '',
  ubicacion: '',
  precio: '',
  estado: 'disponible',
};

function toFormState(propiedad) {
  if (!propiedad) return initialState;
  return {
    proyecto: propiedad.proyecto ?? '',
    ubicacion: propiedad.ubicacion ?? '',
    precio: propiedad.precio === undefined || propiedad.precio === null
      ? ''
      : String(propiedad.precio),
    estado: ESTADOS_VALIDOS.includes(propiedad.estado) ? propiedad.estado : 'disponible',
  };
}

function validar(form) {
  const errores = {};
  if (!form.proyecto.trim()) errores.proyecto = 'El nombre del proyecto es obligatorio.';
  if (!form.ubicacion.trim()) errores.ubicacion = 'La ubicación es obligatoria.';

  const precioStr = String(form.precio).trim();
  if (!precioStr) {
    errores.precio = 'El precio es obligatorio.';
  } else {
    const precioNum = Number(precioStr);
    if (!Number.isFinite(precioNum)) {
      errores.precio = 'El precio debe ser un número válido.';
    } else if (precioNum <= 0) {
      errores.precio = 'El precio debe ser un número positivo mayor que cero.';
    }
  }

  if (!ESTADOS_VALIDOS.includes(form.estado)) {
    errores.estado = 'Estado inválido. Use Disponible o Vendido.';
  }
  return errores;
}

export default function FormularioPropiedad({
  propiedadInicial,
  onSubmit,
  onCancel,
  titleId,
}) {
  const [form, setForm] = useState(() => toFormState(propiedadInicial));
  const [errores, setErrores] = useState({});
  const modoEdicion = Boolean(propiedadInicial?.id);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const erroresValidacion = validar(form);
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion);
      return;
    }
    onSubmit({
      proyecto: form.proyecto.trim(),
      ubicacion: form.ubicacion.trim(),
      precio: Number(form.precio),
      estado: form.estado,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <header className={styles.header}>
        <h3 id={titleId} className={styles.title}>
          {modoEdicion ? 'Editar proyecto' : 'Agregar proyecto'}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className={styles.closeBtn}
          aria-label="Cerrar formulario"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div className={styles.body}>
        <div className={styles.group}>
          <label htmlFor="prop-proyecto">
            Proyecto <span className={styles.required} aria-label="obligatorio">*</span>
          </label>
          <input
            type="text"
            id="prop-proyecto"
            name="proyecto"
            value={form.proyecto}
            onChange={handleChange}
            placeholder="Ej. Edificio Central"
            aria-invalid={Boolean(errores.proyecto)}
            aria-describedby={errores.proyecto ? 'err-proyecto' : undefined}
            required
          />
          {errores.proyecto && (
            <small id="err-proyecto" className={styles.errorText} role="alert">
              {errores.proyecto}
            </small>
          )}
        </div>

        <div className={styles.group}>
          <label htmlFor="prop-ubicacion">
            Ubicación <span className={styles.required} aria-label="obligatorio">*</span>
          </label>
          <input
            type="text"
            id="prop-ubicacion"
            name="ubicacion"
            value={form.ubicacion}
            onChange={handleChange}
            placeholder="Ej. Centro, Cali"
            aria-invalid={Boolean(errores.ubicacion)}
            aria-describedby={errores.ubicacion ? 'err-ubicacion' : undefined}
            required
          />
          {errores.ubicacion && (
            <small id="err-ubicacion" className={styles.errorText} role="alert">
              {errores.ubicacion}
            </small>
          )}
        </div>

        <div className={styles.row}>
          <div className={styles.group}>
            <label htmlFor="prop-precio">
              Precio (USD) <span className={styles.required} aria-label="obligatorio">*</span>
            </label>
            <input
              type="number"
              id="prop-precio"
              name="precio"
              value={form.precio}
              onChange={handleChange}
              placeholder="1000000"
              min="1"
              step="1"
              inputMode="numeric"
              aria-invalid={Boolean(errores.precio)}
              aria-describedby={errores.precio ? 'err-precio' : undefined}
              required
            />
            {errores.precio && (
              <small id="err-precio" className={styles.errorText} role="alert">
                {errores.precio}
              </small>
            )}
          </div>

          <div className={styles.group}>
            <label htmlFor="prop-estado">
              Estado <span className={styles.required} aria-label="obligatorio">*</span>
            </label>
            <select
              id="prop-estado"
              name="estado"
              value={form.estado}
              onChange={handleChange}
              aria-invalid={Boolean(errores.estado)}
            >
              <option value="disponible">Disponible</option>
              <option value="vendido">Vendido</option>
            </select>
            {errores.estado && (
              <small className={styles.errorText} role="alert">
                {errores.estado}
              </small>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <button
          type="button"
          onClick={onCancel}
          className={styles.btnSecondary}
        >
          Cancelar
        </button>
        <button type="submit" className={styles.btnPrimary}>
          {modoEdicion ? 'Guardar cambios' : 'Agregar proyecto'}
        </button>
      </footer>
    </form>
  );
}
