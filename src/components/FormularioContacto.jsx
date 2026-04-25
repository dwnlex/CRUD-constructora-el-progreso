import { useState } from 'react';
import { opcionesProyecto } from '../data/siteData';
import styles from './FormularioContacto.module.css';

const initialState = {
  nombre: '',
  email: '',
  telefono: '',
  proyecto: '',
  mensaje: '',
};

export default function FormularioContacto() {
  const [form, setForm] = useState(initialState);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre.trim() || !form.email.trim()) {
      setError('Por favor completa los campos obligatorios.');
      return;
    }
    /* Aquí irá la integración con API real */
    setEnviado(true);
    setForm(initialState);
  }

  if (enviado) {
    return (
      <div className={styles.success} role="alert">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3>¡Mensaje enviado!</h3>
        <p>Nos pondremos en contacto contigo pronto.</p>
        <button onClick={() => setEnviado(false)} className={styles.btnSecondary}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {error && (
        <div className={styles.errorBox} role="alert">{error}</div>
      )}

      {/* Fila: nombre + email */}
      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="nombre">
            Nombre <span className={styles.required} aria-label="obligatorio">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Su nombre completo"
            required
            autoComplete="name"
          />
        </div>

        <div className={styles.group}>
          <label htmlFor="email">
            Email <span className={styles.required} aria-label="obligatorio">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            required
            autoComplete="email"
          />
        </div>
      </div>

      {/* Teléfono */}
      <div className={styles.group}>
        <label htmlFor="telefono">Teléfono</label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
          placeholder="+57 300 000 0000"
          autoComplete="tel"
        />
      </div>

      {/* Selector de proyecto */}
      <div className={styles.group}>
        <label htmlFor="proyecto">Proyecto de interés</label>
        <select
          id="proyecto"
          name="proyecto"
          value={form.proyecto}
          onChange={handleChange}
        >
          {opcionesProyecto.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Mensaje */}
      <div className={styles.group}>
        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          value={form.mensaje}
          onChange={handleChange}
          placeholder="Escriba su consulta aquí..."
          aria-describedby="mensaje-ayuda"
        />
        <small id="mensaje-ayuda" className={styles.hint}>
          Cuéntenos sobre el proyecto que le interesa.
        </small>
      </div>

      <button type="submit" className={styles.btnPrimary}>
        Enviar mensaje
      </button>
    </form>
  );
}
